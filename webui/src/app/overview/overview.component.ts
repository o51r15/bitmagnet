import {
  ChangeDetectionStrategy,
  Component,
  computed,
  DestroyRef,
  inject,
  OnInit,
  signal,
} from "@angular/core";
import { takeUntilDestroyed, toSignal } from "@angular/core/rxjs-interop";
import { HttpClient } from "@angular/common/http";
import { catchError, forkJoin, of, switchMap, timer } from "rxjs";
import { AppModule } from "../app.module";
import { AuthService } from "../auth/auth.service";
import { HealthModule } from "../health/health.module";
import { HealthService } from "../health/health.service";
import {
  IngestStatusComponent,
  SourceStatus,
} from "../ingest-status/ingest-status.component";
import { DocumentTitleComponent } from "../layout/document-title.component";
import { TimeAgoPipe } from "../pipes/time-ago.pipe";
import { FilesizePipe } from "../pipes/filesize.pipe";
import { IndexerView, ProwlarrService } from "../prowlarr/prowlarr.service";
import { SettingsService } from "../settings/settings.service";
import { SystemInfo, SystemService } from "../system/system.service";
import { SetupService, setupSteps } from "../setup/setup.service";
import { TorrentMetricsComponent } from "../dashboard/torrents/torrent-metrics.component";
import { UI, type Tone } from "../ui";

/** Colour of the health banner for a health status. */
export function healthTone(status: string | undefined): Tone {
  switch (status) {
    case "up":
      return "ok";
    case "degraded":
      return "warn";
    case "error":
    case "down":
      return "danger";
    default:
      return "info";
  }
}

export interface Attention {
  icon: string;
  /** Translation key under overview.attention */
  key: string;
  params?: Record<string, string | number>;
  link: string;
  severity: "error" | "warning" | "info";
}

const pollMs = 30_000;

/** Status at a glance, what needs attention, then the torrent charts. */
@Component({
  selector: "app-overview",
  imports: [
    AppModule,
    HealthModule,
    IngestStatusComponent,
    DocumentTitleComponent,
    TimeAgoPipe,
    FilesizePipe,
    TorrentMetricsComponent,
    ...UI,
  ],
  templateUrl: "./overview.component.html",
  styleUrl: "./overview.component.scss",
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class OverviewComponent implements OnInit {
  private http = inject(HttpClient);
  private destroyRef = inject(DestroyRef);
  private prowlarr = inject(ProwlarrService);
  private settings = inject(SettingsService);
  private systemService = inject(SystemService);
  auth = inject(AuthService);
  setup = inject(SetupService);
  /** Wizard steps not done yet (skipped or never visited). */
  setupOpen = computed(() => {
    const s = this.setup.status();
    return s ? setupSteps.filter((k) => s.steps[k] !== "done") : [];
  });
  setupDismissed = signal(false);

  dismissSetup(): void {
    for (const k of this.setupOpen()) {
      this.setup.skip(k).subscribe({ error: () => undefined });
    }
    this.setupDismissed.set(true);
  }
  health = toSignal(inject(HealthService).result$);
  healthTone = computed(() => healthTone(this.health()?.status));

  sources = signal<SourceStatus[] | null>(null);
  system = signal<SystemInfo | null>(null);
  indexers = signal<IndexerView[] | null>(null);

  added24h = computed(() =>
    (this.sources() ?? []).reduce((n, s) => n + s.added24h, 0),
  );
  lastAdded = computed(() => {
    const times = (this.sources() ?? [])
      .map((s) => s.lastAddedAt)
      .filter((t): t is string => !!t)
      .sort();
    return times.length ? times[times.length - 1] : null;
  });
  selectedIndexers = computed(
    () => (this.indexers() ?? []).filter((i) => i.selected).length,
  );
  dbPercent = computed(() => {
    const db = this.system()?.database;
    return db && db.limitBytes > 0
      ? Math.round((db.sizeBytes / db.limitBytes) * 100)
      : null;
  });

  attention = computed((): Attention[] => {
    const out: Attention[] = [];
    for (const c of this.health()?.checks ?? []) {
      if (c.status === "down") {
        out.push({
          icon: "error",
          key: "check_down",
          params: { name: c.key },
          link: "/system",
          severity: "error",
        });
      }
    }
    for (const i of this.indexers() ?? []) {
      if (i.selected && i.lastError) {
        out.push({
          icon: "rss_feed",
          key: "indexer_error",
          params: { name: i.name },
          link: "/sources",
          severity: "warning",
        });
      }
    }
    const pct = this.dbPercent();
    if (pct !== null && pct >= 90) {
      out.push({
        icon: "storage",
        key: this.system()?.database?.paused ? "storage_full" : "storage_high",
        params: { pct },
        link: "/settings/storage",
        severity: this.system()?.database?.paused ? "error" : "warning",
      });
    }
    if ((this.settings.tree()?.restartPending ?? []).length > 0) {
      out.push({
        icon: "restart_alt",
        key: "restart_pending",
        link: "/settings",
        severity: "info",
      });
    }
    const a = this.auth.status();
    if (a && a.method === "password" && !a.passwordSet) {
      out.push({
        icon: "lock_open",
        key: "no_password",
        link: "/settings/security",
        severity: "warning",
      });
    }
    return out;
  });

  ngOnInit(): void {
    this.setup.load().subscribe({ error: () => undefined });
    timer(0, pollMs)
      .pipe(
        switchMap(() =>
          forkJoin({
            ingest: this.http
              .get<{ sources: SourceStatus[] }>("/api/status/ingest")
              .pipe(catchError(() => of(null))),
            system: this.systemService.info().pipe(catchError(() => of(null))),
            indexers: this.prowlarr.indexers().pipe(catchError(() => of(null))),
            tree: this.settings.load().pipe(catchError(() => of(null))),
          }),
        ),
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe((r) => {
        if (r.ingest) this.sources.set(r.ingest.sources);
        if (r.system) this.system.set(r.system);
        if (r.indexers) this.indexers.set(r.indexers);
      });
  }
}
