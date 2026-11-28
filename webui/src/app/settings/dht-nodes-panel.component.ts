import { Clipboard } from "@angular/cdk/clipboard";
import { DatePipe, DecimalPipe, NgTemplateOutlet } from "@angular/common";
import { HttpClient, HttpErrorResponse } from "@angular/common/http";
import {
  ChangeDetectionStrategy,
  Component,
  computed,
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
import { ComposeVariant, composeFile, guessMainUrl } from "./dht-node-compose";
import { SettingsService } from "./settings.service";

export interface NodeStats {
  uptimeSeconds?: number;
  ktableNodes?: number;
  buffered?: number;
  bufferCapacity?: number;
  failedRequests?: number;
  lastError?: string;
  metaInfoPaused?: boolean;
  mainReachable?: boolean;
  dropped?: number;
}

export interface DhtNode {
  id: number;
  name: string;
  tokenHint: string;
  paused: boolean;
  scalingFactor: number | null;
  scalingFactorInUse: number;
  followsDefault: boolean;
  version: string;
  lastAddress: string;
  lastSeenAt: string | null;
  online: boolean;
  torrentsLastHour: number;
  stats: NodeStats;
  torrentsTotal: number;
  scrapesTotal: number;
}

interface NodesResponse {
  nodes: DhtNode[];
  defaultScalingFactor: number;
}

/** The token just made, shown once with the compose file. */
interface Issued {
  nodeId: number;
  name: string;
  token: string;
}

type Panel =
  | { kind: "add" }
  | { kind: "rename"; id: number }
  | { kind: "token"; id: number }
  | { kind: "remove"; id: number };

const speeds = [1, 2, 3, 5, 10];
const crawlerWorker = "dht_crawler";

function errorText(e: unknown): string {
  if (e instanceof HttpErrorResponse) {
    const body = e.error as { error?: string } | null;
    return body?.error ?? e.message;
  }
  return String(e);
}

/**
 * Settings › Network: the main's own DHT crawler switch and the list of
 * remote DHT nodes, with a compose file for adding one.
 */
@Component({
  selector: "app-dht-nodes-panel",
  imports: [
    TranslocoDirective,
    SectionCardComponent,
    FormsModule,
    DecimalPipe,
    DatePipe,
    NgTemplateOutlet,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: "./dht-nodes-panel.component.html",
  styleUrl: "./dht-nodes-panel.component.scss",
})
export class DhtNodesPanelComponent implements OnInit {
  private http = inject(HttpClient);
  private settings = inject(SettingsService);
  private clipboard = inject(Clipboard);
  private destroyRef = inject(DestroyRef);

  readonly speeds = speeds;
  readonly nodes = signal<DhtNode[]>([]);
  readonly defaultSpeed = signal(1);
  readonly failed = signal(false);
  readonly busy = signal(false);
  readonly error = signal<string | null>(null);
  readonly panel = signal<Panel | null>(null);
  readonly issued = signal<Issued | null>(null);
  readonly copied = signal(false);

  // the main's own crawler (workers.enabled)
  readonly workers = signal<string[] | null>(null);
  readonly workersLocked = signal(false);
  readonly ownOn = computed(
    () => this.workers()?.includes(crawlerWorker) ?? false,
  );
  readonly ownChanged = signal(false);

  // add form and compose generator
  newName = "";
  renameTo = "";
  readonly variant = signal<ComposeVariant>("plain");
  readonly mainUrl = signal(guessMainUrl(globalThis.location?.origin ?? ""));
  readonly compose = computed(() => {
    const i = this.issued();
    return composeFile({
      variant: this.variant(),
      mainUrl: this.mainUrl(),
      token: i?.token ?? "",
    });
  });

  ngOnInit(): void {
    timer(0, 15_000)
      .pipe(
        switchMap(() =>
          this.http
            .get<NodesResponse>("/api/dht-nodes")
            .pipe(catchError(() => of(null))),
        ),
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe((r) => this.apply(r));
    void this.loadWorkers();
  }

  private apply(r: NodesResponse | null): void {
    this.failed.set(r === null);
    if (r) {
      this.nodes.set(r.nodes);
      this.defaultSpeed.set(r.defaultScalingFactor || 1);
    }
  }

  private async loadWorkers(): Promise<void> {
    try {
      const tree = await firstValueFrom(this.settings.load());
      const f = tree.fields.find((x) => x.path === "workers.enabled");
      if (f) {
        this.workers.set(Array.isArray(f.value) ? (f.value as string[]) : []);
        this.workersLocked.set(f.locked);
      }
    } catch {
      this.workers.set(null);
    }
  }

  async refresh(): Promise<void> {
    try {
      this.apply(
        await firstValueFrom(this.http.get<NodesResponse>("/api/dht-nodes")),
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

  tone(n: DhtNode): string {
    if (n.paused) return "neutral";
    if (!n.online) return "danger";
    if (n.stats?.metaInfoPaused || n.stats?.mainReachable === false) {
      return "warn";
    }
    return "ok";
  }

  isOpen(kind: Panel["kind"], id?: number): boolean {
    const p = this.panel();
    if (!p || p.kind !== kind) return false;
    return p.kind === "add" || p.id === id;
  }

  close(): void {
    this.panel.set(null);
    this.error.set(null);
  }

  // ---- the main's own crawler ----

  async setOwn(on: boolean): Promise<void> {
    const current = this.workers() ?? [];
    const next = on
      ? [...current.filter((w) => w !== crawlerWorker), crawlerWorker]
      : current.filter((w) => w !== crawlerWorker);
    const ok = await this.run(() =>
      firstValueFrom(this.settings.apply({ set: { "workers.enabled": next } })),
    );
    if (ok) {
      this.workers.set(next);
      this.ownChanged.set(true);
      void this.loadWorkers();
    }
  }

  // ---- add ----

  openAdd(): void {
    this.newName = "";
    this.issued.set(null);
    this.copied.set(false);
    this.error.set(null);
    this.panel.set({ kind: "add" });
  }

  async add(): Promise<void> {
    const name = this.newName.trim();
    if (!name) return;
    await this.run(async () => {
      const r = await firstValueFrom(
        this.http.post<{ node: DhtNode; token: string }>("/api/dht-nodes", {
          name,
        }),
      );
      this.issued.set({ nodeId: r.node.id, name: r.node.name, token: r.token });
    });
  }

  copyCompose(): void {
    this.copied.set(this.clipboard.copy(this.compose()));
  }

  done(): void {
    this.issued.set(null);
    this.close();
  }

  // ---- per node ----

  private patch(n: DhtNode, body: Record<string, unknown>): Promise<boolean> {
    return this.run(() =>
      firstValueFrom(this.http.patch(`/api/dht-nodes/${n.id}`, body)),
    );
  }

  togglePause(n: DhtNode): void {
    void this.patch(n, { paused: !n.paused });
  }

  /** 0 follows the main's crawl speed. */
  setSpeed(n: DhtNode, value: string): void {
    void this.patch(n, { scalingFactor: Number(value) });
  }

  speedValue(n: DhtNode): string {
    return n.followsDefault ? "0" : String(n.scalingFactor);
  }

  speedOptions(n: DhtNode): number[] {
    const s = n.scalingFactor;
    return s && !speeds.includes(s)
      ? [...speeds, s].sort((a, b) => a - b)
      : speeds;
  }

  openRename(n: DhtNode): void {
    this.renameTo = n.name;
    this.error.set(null);
    this.panel.set({ kind: "rename", id: n.id });
  }

  async rename(n: DhtNode): Promise<void> {
    if (await this.patch(n, { name: this.renameTo.trim() })) this.close();
  }

  openToken(n: DhtNode): void {
    this.issued.set(null);
    this.copied.set(false);
    this.error.set(null);
    this.panel.set({ kind: "token", id: n.id });
  }

  async newToken(n: DhtNode): Promise<void> {
    await this.run(async () => {
      const r = await firstValueFrom(
        this.http.post<{ token: string }>(`/api/dht-nodes/${n.id}/token`, {}),
      );
      this.issued.set({ nodeId: n.id, name: n.name, token: r.token });
    });
  }

  openRemove(n: DhtNode): void {
    this.error.set(null);
    this.panel.set({ kind: "remove", id: n.id });
  }

  async remove(n: DhtNode): Promise<void> {
    if (
      await this.run(() =>
        firstValueFrom(this.http.delete(`/api/dht-nodes/${n.id}`)),
      )
    ) {
      this.close();
    }
  }
}
