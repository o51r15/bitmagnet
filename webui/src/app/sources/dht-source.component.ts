import { HttpErrorResponse } from "@angular/common/http";
import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  OnInit,
  signal,
} from "@angular/core";
import { toSignal } from "@angular/core/rxjs-interop";
import { MatSlideToggleModule } from "@angular/material/slide-toggle";
import { HttpClient } from "@angular/common/http";
import { catchError, firstValueFrom, of } from "rxjs";
import { AppModule } from "../app.module";
import { HealthModule } from "../health/health.module";
import { HealthService } from "../health/health.service";
import { SourceStatus } from "../ingest-status/ingest-status.component";
import { DocumentTitleComponent } from "../layout/document-title.component";
import { TimeAgoPipe } from "../pipes/time-ago.pipe";
import { SettingField, SettingsService } from "../settings/settings.service";
import { SystemInfo, SystemService } from "../system/system.service";

const crawlerKey = "dht_crawler";

/** DHT crawler on/off for this container, plus what is arriving from DHT. */
@Component({
  selector: "app-dht-source",
  imports: [
    AppModule,
    HealthModule,
    MatSlideToggleModule,
    TimeAgoPipe,
    DocumentTitleComponent,
  ],
  templateUrl: "./dht-source.component.html",
  styleUrl: "./dht-source.component.scss",
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DhtSourceComponent implements OnInit {
  private http = inject(HttpClient);
  private settings = inject(SettingsService);
  private systemService = inject(SystemService);
  health = toSignal(inject(HealthService).result$);

  workersField = signal<SettingField | null>(null);
  system = signal<SystemInfo | null>(null);
  dht = signal<SourceStatus | null | undefined>(undefined);
  saving = signal(false);
  error = signal<string | null>(null);

  /** dht_crawler is in workers.enabled (what this container is set to run). */
  configuredOn = computed(() => {
    const v = this.workersField()?.value;
    return Array.isArray(v) && v.includes(crawlerKey);
  });
  /** The crawler worker is actually running right now. */
  running = computed(
    () =>
      this.system()?.workers?.find((w) => w.key === crawlerKey)?.started ??
      false,
  );
  pendingRestart = computed(() => this.configuredOn() !== this.running());
  check = computed(() =>
    this.health()?.checks.find((c) => c.key.toLowerCase().includes("dht")),
  );

  ngOnInit(): void {
    this.refresh();
  }

  refresh(): void {
    this.settings.load().subscribe({
      next: (tree) =>
        this.workersField.set(
          tree.fields.find((f) => f.path === "workers.enabled") ?? null,
        ),
      error: () => undefined,
    });
    this.systemService.info().subscribe({
      next: (i) => this.system.set(i),
      error: () => undefined,
    });
    this.http
      .get<{ sources: SourceStatus[] }>("/api/status/ingest")
      .pipe(catchError(() => of(null)))
      .subscribe((r) =>
        this.dht.set(r?.sources.find((s) => s.source === "dht") ?? null),
      );
  }

  async toggle(on: boolean): Promise<void> {
    const current = (this.workersField()?.value as string[] | undefined) ?? [];
    const next = on
      ? [...current.filter((k) => k !== crawlerKey), crawlerKey]
      : current.filter((k) => k !== crawlerKey);
    this.saving.set(true);
    this.error.set(null);
    try {
      await firstValueFrom(
        this.settings.apply({ set: { "workers.enabled": next } }),
      );
    } catch (e: unknown) {
      this.error.set(
        e instanceof HttpErrorResponse
          ? ((e.error as { error?: string } | null)?.error ?? e.message)
          : String(e),
      );
    } finally {
      this.saving.set(false);
      this.refresh();
    }
  }
}
