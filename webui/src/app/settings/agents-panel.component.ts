import { DatePipe, DecimalPipe } from "@angular/common";
import { HttpClient, HttpErrorResponse } from "@angular/common/http";
import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  inject,
  OnInit,
  signal,
} from "@angular/core";
import { takeUntilDestroyed } from "@angular/core/rxjs-interop";
import { FormsModule } from "@angular/forms";
import { TranslocoDirective } from "@jsverse/transloco";
import { catchError, firstValueFrom, of, switchMap, timer } from "rxjs";
import { SectionCardComponent } from "../ui/section-card.component";

export interface AgentUsage {
  /** calls for new torrents today */
  requests: number;
  /** calls for backfill today */
  backlogRequests: number;
  lookups: number;
  matches: number;
}

export interface Agent {
  id: number;
  kind: "tmdb" | "plex" | "abs";
  name: string;
  url: string;
  source: string;
  enabled: boolean;
  position: number;
  ratePerSecond: number;
  /** daily call limit for new torrents; 0 = none */
  dailyCap: number;
  /** daily call limit for backfill; 0 = none */
  backlogDailyCap: number;
  trustServerScore: boolean;
  contentTypes: string[];
  hasToken: boolean;
  active: boolean;
  today: AgentUsage;
  waitUntil?: string;
  backlogWaitUntil?: string;
  pausedUntil?: string;
  lastError?: string;
}

interface PurgeState {
  agentId: number;
  name: string;
  done: number;
  total: number;
  running: boolean;
  error?: string;
}

interface AgentsResponse {
  agents: Agent[];
  strictness: number;
  purge: PurgeState | null;
}

interface Manifest {
  identifier: string;
  title: string;
  types: string[];
  source: string;
}

interface TestResult {
  matched: boolean;
  content?: { source: string; id: string; title: string; year?: number };
  error?: string;
  tookMs: number;
}

interface AgentForm {
  id: number | null;
  kind: "plex" | "abs";
  name: string;
  url: string;
  token: string;
  // a key is saved for this agent (edit only); removeToken clears it on save
  hasToken: boolean;
  removeToken: boolean;
  source: string;
  types: Record<string, boolean>;
  enabled: boolean;
  ratePerSecond: number;
  // daily call limits; null (blank) = no limit
  dailyCap: number | null;
  backlogDailyCap: number | null;
  trustServerScore: boolean;
  advanced: boolean;
  found: string | null;
}

/** A blank or non-positive limit field means no limit (0 on the server). */
function limit(v: number | null | undefined): number {
  return v && v > 0 ? Math.floor(v) : 0;
}

type Panel =
  | { kind: "test"; id: number }
  | { kind: "purge"; id: number }
  | { kind: "form" };

const contentTypes = ["movie", "tv_show", "xxx", "ebook", "audiobook", "comic"];

function errorText(e: unknown): string {
  if (e instanceof HttpErrorResponse) {
    const body = e.error as { error?: string } | null;
    return body?.error ?? e.message;
  }
  return String(e);
}

/**
 * Settings › Metadata: the ordered list of metadata agents, with test,
 * purge and the form for adding a Plex-format metadata server.
 */
@Component({
  selector: "app-agents-panel",
  imports: [
    TranslocoDirective,
    SectionCardComponent,
    FormsModule,
    DecimalPipe,
    DatePipe,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: "./agents-panel.component.html",
  styleUrl: "./agents-panel.component.scss",
})
export class AgentsPanelComponent implements OnInit {
  private http = inject(HttpClient);
  private destroyRef = inject(DestroyRef);

  readonly types = contentTypes;
  readonly agents = signal<Agent[]>([]);
  readonly purge = signal<PurgeState | null>(null);
  readonly failed = signal(false);
  readonly panel = signal<Panel | null>(null);
  readonly busy = signal(false);
  readonly error = signal<string | null>(null);

  // test
  testTitle = "";
  testType = "movie";
  testYear: number | null = null;
  readonly testResult = signal<TestResult | null>(null);

  // purge
  readonly purgeCounts = signal<{ content: number; torrents: number } | null>(
    null,
  );
  purgeConfirm = "";

  // add / edit
  form: AgentForm = this.emptyForm();

  ngOnInit(): void {
    timer(0, 15_000)
      .pipe(
        switchMap(() =>
          this.http
            .get<AgentsResponse>("/api/metadata/agents")
            .pipe(catchError(() => of(null))),
        ),
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe((r) => this.apply(r));
  }

  private apply(r: AgentsResponse | null): void {
    this.failed.set(r === null);
    if (r) {
      this.agents.set(r.agents);
      this.purge.set(r.purge);
    }
  }

  async refresh(): Promise<void> {
    try {
      this.apply(
        await firstValueFrom(
          this.http.get<AgentsResponse>("/api/metadata/agents"),
        ),
      );
    } catch {
      this.failed.set(true);
    }
  }

  private async run(fn: () => Promise<unknown>): Promise<boolean> {
    this.busy.set(true);
    this.error.set(null);
    try {
      await fn();
      await this.refresh();
      return true;
    } catch (e) {
      this.error.set(errorText(e));
      return false;
    } finally {
      this.busy.set(false);
    }
  }

  tone(a: Agent): string {
    if (!a.active) return "neutral";
    if (a.pausedUntil) return "warn";
    if (a.lastError) return "danger";
    if (a.waitUntil) return "warn";
    return "ok";
  }

  isOpen(kind: Panel["kind"], id?: number): boolean {
    const p = this.panel();
    if (!p || p.kind !== kind) return false;
    return p.kind === "form" || p.id === id;
  }

  close(): void {
    this.panel.set(null);
    this.error.set(null);
  }

  // ---- order and on/off ----

  move(index: number, by: number): void {
    const list = [...this.agents()];
    const to = index + by;
    if (to < 0 || to >= list.length) return;
    [list[index], list[to]] = [list[to], list[index]];
    this.agents.set(list);
    void this.run(() =>
      firstValueFrom(
        this.http.post("/api/metadata/agents/order", {
          ids: list.map((a) => a.id),
        }),
      ),
    );
  }

  toggle(a: Agent): void {
    void this.run(() =>
      firstValueFrom(
        this.http.put(`/api/metadata/agents/${a.id}`, {
          ...this.body(a),
          enabled: !a.enabled,
        }),
      ),
    );
  }

  private body(a: Agent) {
    return {
      name: a.name,
      url: a.url,
      contentTypes: a.contentTypes,
      enabled: a.enabled,
      ratePerSecond: a.ratePerSecond,
      dailyCap: a.dailyCap,
      backlogDailyCap: a.backlogDailyCap,
      trustServerScore: a.trustServerScore,
    };
  }

  // ---- test ----

  openTest(a: Agent): void {
    this.testResult.set(null);
    this.testType = a.contentTypes.includes(this.testType)
      ? this.testType
      : a.contentTypes[0];
    this.panel.set({ kind: "test", id: a.id });
  }

  async test(a: Agent): Promise<void> {
    if (!this.testTitle.trim()) return;
    this.testResult.set(null);
    await this.run(async () => {
      this.testResult.set(
        await firstValueFrom(
          this.http.post<TestResult>(`/api/metadata/agents/${a.id}/test`, {
            title: this.testTitle.trim(),
            type: this.testType,
            year: this.testYear ?? 0,
          }),
        ),
      );
    });
  }

  // ---- purge ----

  async openPurge(a: Agent): Promise<void> {
    this.purgeCounts.set(null);
    this.purgeConfirm = "";
    this.panel.set({ kind: "purge", id: a.id });
    await this.run(async () => {
      const r = await firstValueFrom(
        this.http.get<{ counts: { content: number; torrents: number } }>(
          `/api/metadata/agents/${a.id}/purge`,
        ),
      );
      this.purgeCounts.set(r.counts);
    });
  }

  async runPurge(a: Agent): Promise<void> {
    const ok = await this.run(() =>
      firstValueFrom(
        this.http.post(`/api/metadata/agents/${a.id}/purge`, {
          confirm: this.purgeConfirm,
        }),
      ),
    );
    if (ok) this.close();
  }

  // ---- remove ----

  async remove(a: Agent): Promise<void> {
    await this.run(() =>
      firstValueFrom(this.http.delete(`/api/metadata/agents/${a.id}`)),
    );
  }

  // ---- add / edit ----

  private emptyForm(): AgentForm {
    return {
      id: null,
      kind: "plex",
      name: "",
      url: "",
      token: "",
      hasToken: false,
      removeToken: false,
      source: "",
      types: {
        movie: true,
        tv_show: true,
        xxx: false,
        ebook: false,
        audiobook: false,
        comic: false,
      },
      enabled: true,
      ratePerSecond: 5,
      dailyCap: null,
      backlogDailyCap: null,
      trustServerScore: false,
      advanced: false,
      found: null,
    };
  }

  openAdd(): void {
    this.form = this.emptyForm();
    this.error.set(null);
    this.panel.set({ kind: "form" });
  }

  openEdit(a: Agent): void {
    this.form = {
      id: a.id,
      kind: a.kind === "abs" ? "abs" : "plex",
      name: a.name,
      url: a.url,
      token: "",
      hasToken: a.hasToken,
      removeToken: false,
      source: a.source,
      types: Object.fromEntries(
        contentTypes.map((t) => [t, a.contentTypes.includes(t)]),
      ),
      enabled: a.enabled,
      ratePerSecond: a.ratePerSecond,
      dailyCap: a.dailyCap > 0 ? a.dailyCap : null,
      backlogDailyCap: a.backlogDailyCap > 0 ? a.backlogDailyCap : null,
      trustServerScore: a.trustServerScore,
      advanced: a.ratePerSecond !== 5 || a.trustServerScore,
      found: null,
    };
    this.error.set(null);
    this.panel.set({ kind: "form" });
  }

  setKind(kind: "plex" | "abs"): void {
    this.form.kind = kind;
    this.form.found = null;
    this.form.types = Object.fromEntries(
      contentTypes.map((t) => [
        t,
        kind === "abs"
          ? t === "ebook" || t === "audiobook"
          : t === "movie" || t === "tv_show",
      ]),
    );
  }

  async probe(): Promise<void> {
    await this.run(async () => {
      const m = await firstValueFrom(
        this.http.post<Manifest>("/api/metadata/agents/probe", {
          kind: this.form.kind,
          url: this.form.url,
          token: this.form.removeToken ? "" : this.form.token,
          // empty token on an existing agent: the server uses the saved key
          // if the address is unchanged
          id: this.form.removeToken ? null : this.form.id,
        }),
      );
      this.form.found = m.title || m.identifier;
      if (!this.form.name) this.form.name = m.title;
      if (this.form.id === null) this.form.source = m.source;
      if (m.types.length) {
        this.form.types = Object.fromEntries(
          contentTypes.map((t) => [t, m.types.includes(t)]),
        );
      }
    });
  }

  async save(): Promise<void> {
    const f = this.form;
    const body = {
      kind: f.kind,
      name: f.name,
      url: f.url,
      source: f.source,
      contentTypes: contentTypes.filter((t) => f.types[t]),
      enabled: f.enabled,
      ratePerSecond: f.ratePerSecond,
      dailyCap: limit(f.dailyCap),
      backlogDailyCap: limit(f.backlogDailyCap),
      trustServerScore: f.trustServerScore,
      // on edit: a typed key replaces the saved one, "remove" sends "" to
      // clear it, and an empty field (null) keeps it
      token: f.token
        ? f.token
        : f.id !== null && f.removeToken
          ? ""
          : f.id !== null
            ? null
            : "",
    };
    const ok = await this.run(() =>
      firstValueFrom(
        f.id === null
          ? this.http.post("/api/metadata/agents", body)
          : this.http.put(`/api/metadata/agents/${f.id}`, body),
      ),
    );
    if (ok) this.close();
  }
}
