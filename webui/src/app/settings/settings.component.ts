import { HttpErrorResponse } from "@angular/common/http";
import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  input,
  OnInit,
  signal,
} from "@angular/core";
import { MatSlideToggleModule } from "@angular/material/slide-toggle";
import { firstValueFrom } from "rxjs";
import { AppModule } from "../app.module";
import { AuthService } from "../auth/auth.service";
import { BrowserStorageService } from "../browser-storage/browser-storage.service";
import { DocumentTitleComponent } from "../layout/document-title.component";
import { UI } from "../ui";
import { AgentsPanelComponent } from "./agents-panel.component";
import { BacklogPanelComponent } from "./backlog-panel.component";
import { DhtNodesPanelComponent } from "./dht-nodes-panel.component";
import { SecurityPanelComponent } from "./security-panel.component";
import { SettingFieldComponent } from "./setting-field.component";
import { FieldError, SettingField, SettingsService } from "./settings.service";
import { TrimRulesComponent } from "./trim-rules.component";

export interface SettingsSection {
  key: string;
  icon: string;
  /** Path prefixes shown in this section, in display order. */
  prefixes: string[];
}

export const settingsSections: SettingsSection[] = [
  {
    key: "general",
    icon: "tune",
    prefixes: ["log.", "workers.", "processor.", "system."],
  },
  {
    key: "metadata",
    icon: "travel_explore",
    // TMDB key, backlog speed and pause, then the advanced fields
    prefixes: [
      "tmdb.",
      "metadata_backlog.speed",
      "metadata_backlog.paused",
      "metadata_agents.",
      "metadata_backlog.",
    ],
  },
  {
    key: "storage",
    icon: "storage",
    prefixes: ["storage_guard.", "db_trim.", "db_import."],
  },
  {
    key: "network",
    icon: "lan",
    prefixes: ["dht_crawler.", "http_server."],
  },
  { key: "security", icon: "shield", prefixes: ["auth."] },
  { key: "advanced", icon: "data_object", prefixes: [] },
];

/** Edited on their own pages, not here. */
const elsewhere = new Set([
  "rss.feeds",
  "tmdb.enabled",
  // set with the type checkboxes on the Lookup backlog card
  "metadata_backlog.types",
]);
const EXTRAS_KEY = "bitmagnet-settings-extras";

export function sectionOf(path: string): string {
  for (const s of settingsSections) {
    if (s.prefixes.some((p) => path.startsWith(p))) {
      return s.key;
    }
  }
  return "general";
}

@Component({
  selector: "app-settings",
  imports: [
    AppModule,
    ...UI,
    MatSlideToggleModule,
    DocumentTitleComponent,
    SettingFieldComponent,
    TrimRulesComponent,
    AgentsPanelComponent,
    DhtNodesPanelComponent,
    BacklogPanelComponent,
    SecurityPanelComponent,
  ],
  templateUrl: "./settings.component.html",
  styleUrl: "./settings.component.scss",
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SettingsComponent implements OnInit {
  private settings = inject(SettingsService);
  private storage = inject(BrowserStorageService);
  auth = inject(AuthService);

  /** Bound from the :section route parameter. */
  section = input<string>("general");

  sections = settingsSections;
  tree = this.settings.tree;
  loadError = signal(false);

  draft = signal<Record<string, unknown>>({});
  errors = signal<Record<string, string>>({});
  saving = signal(false);
  savedNote = signal(false);
  sectionError = signal<string | null>(null);
  importing = signal(false);
  importedCount = signal<number | null>(null);
  showExtras = signal(this.storage.get(EXTRAS_KEY) === "1");

  current = computed(
    () =>
      settingsSections.find((s) => s.key === this.section()) ??
      settingsSections[0],
  );

  /** Fields for the current section (extras hidden unless switched on). */
  fields = computed(() => {
    const all = this.tree()?.fields ?? [];
    const key = this.current().key;
    const list = all.filter(
      (f) => !elsewhere.has(f.path) && sectionOf(f.path) === key,
    );
    const order = (f: SettingField) =>
      this.current().prefixes.findIndex((p) => f.path.startsWith(p));
    return list
      .filter((f) => f.ui !== "extras" || this.extrasVisible())
      .sort((a, b) => order(a) - order(b));
  });

  hasExtras = computed(() =>
    (this.tree()?.fields ?? []).some(
      (f) => f.ui === "extras" && sectionOf(f.path) === this.current().key,
    ),
  );

  /** Extras show when switched on, or when one of them is already enabled. */
  extrasVisible = computed(
    () =>
      this.showExtras() ||
      (this.tree()?.fields ?? []).some(
        (f) =>
          f.ui === "extras" && f.path.endsWith(".enabled") && f.value === true,
      ),
  );

  dirtyPaths = computed(() =>
    Object.keys(this.draft()).filter(
      (p) =>
        this.draft()[p] !== undefined && sectionOf(p) === this.current().key,
    ),
  );

  torznabOpen = computed(() => {
    const f = this.tree()?.fields.find(
      (x) => x.path === "auth.require_torznab_key",
    );
    return !!this.auth.status()?.passwordSet && f?.value === false;
  });

  ngOnInit(): void {
    this.reload();
    this.auth.refresh().subscribe({ error: () => undefined });
  }

  reload(): void {
    this.settings.load().subscribe({
      next: () => this.loadError.set(false),
      error: () => this.loadError.set(true),
    });
  }

  valueOf(f: SettingField): unknown {
    const d = this.draft();
    return f.path in d && d[f.path] !== undefined ? d[f.path] : f.value;
  }

  isDirty(path: string): boolean {
    return this.draft()[path] !== undefined;
  }

  setDraft(path: string, value: unknown): void {
    this.draft.update((d) => ({ ...d, [path]: value }));
    this.savedNote.set(false);
    this.errors.update((e) => {
      const next = { ...e };
      delete next[path];
      return next;
    });
  }

  discard(): void {
    const keep = Object.fromEntries(
      Object.entries(this.draft()).filter(
        ([p]) => sectionOf(p) !== this.current().key,
      ),
    );
    this.draft.set(keep);
    this.errors.set({});
    this.sectionError.set(null);
  }

  hasUnsavedChanges(): boolean {
    return Object.values(this.draft()).some((v) => v !== undefined);
  }

  toggleExtras(on: boolean): void {
    this.showExtras.set(on);
    if (on) {
      this.storage.set(EXTRAS_KEY, "1");
    } else {
      this.storage.remove(EXTRAS_KEY);
    }
  }

  async save(): Promise<void> {
    const set: Record<string, unknown> = {};
    for (const p of this.dirtyPaths()) {
      const v = this.draft()[p];
      const f = this.tree()?.fields.find((x) => x.path === p);
      // An empty secret box means "keep the stored value": nothing to send.
      if (f?.secret && v === "") {
        continue;
      }
      set[p] = v;
    }
    if (Object.keys(set).length === 0) {
      this.discard();
      return;
    }
    await this.send({ set }, Object.keys(set));
  }

  async reset(path: string): Promise<void> {
    await this.send({ reset: [path] }, [path]);
  }

  private async send(
    change: { set?: Record<string, unknown>; reset?: string[] },
    paths: string[],
  ): Promise<void> {
    this.saving.set(true);
    this.sectionError.set(null);
    this.savedNote.set(false);
    try {
      await firstValueFrom(this.settings.apply(change));
      this.draft.update((d) => {
        const next = { ...d };
        for (const p of paths) delete next[p];
        return next;
      });
      this.errors.set({});
      this.savedNote.set(true);
      await firstValueFrom(this.settings.load());
    } catch (e: unknown) {
      if (e instanceof HttpErrorResponse) {
        const body = e.error as {
          error?: string;
          fields?: FieldError[];
        } | null;
        const byPath: Record<string, string> = {};
        for (const fe of body?.fields ?? []) {
          byPath[fe.path] = fe.message;
        }
        this.errors.set(byPath);
        this.sectionError.set(body?.error ?? e.message);
      } else {
        this.sectionError.set(String(e));
      }
    } finally {
      this.saving.set(false);
    }
  }

  async importYaml(): Promise<void> {
    this.importing.set(true);
    try {
      const r = await firstValueFrom(this.settings.importYaml());
      this.importedCount.set(r.imported);
      await firstValueFrom(this.settings.load());
    } catch (e: unknown) {
      this.sectionError.set(
        e instanceof HttpErrorResponse
          ? ((e.error as { error?: string } | null)?.error ?? e.message)
          : String(e),
      );
    } finally {
      this.importing.set(false);
    }
  }

  displayValue(f: SettingField): string {
    if (f.secret) {
      return f.hasValue ? "••••••" : "";
    }
    return JSON.stringify(f.value) ?? "";
  }
}
