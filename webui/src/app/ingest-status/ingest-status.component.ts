import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  inject,
  OnInit,
  signal,
} from "@angular/core";
import { takeUntilDestroyed } from "@angular/core/rxjs-interop";
import { HttpClient } from "@angular/common/http";
import { catchError, of, switchMap, timer } from "rxjs";
import { AppModule } from "../app.module";
import { TimeAgoPipe } from "../pipes/time-ago.pipe";

export interface SourceStatus {
  source: string;
  name: string;
  lastAddedAt: string | null;
  added24h: number;
  added7d: number;
}

// Matches the server-side cache TTL of /api/status/ingest.
const pollIntervalMs = 30_000;

/**
 * When each torrent source last added a torrent, read from the database so it
 * is correct no matter which container (main, DHT sidecar, import) wrote it.
 */
@Component({
  selector: "app-ingest-status",
  imports: [AppModule, TimeAgoPipe],
  templateUrl: "./ingest-status.component.html",
  styleUrl: "./ingest-status.component.scss",
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class IngestStatusComponent implements OnInit {
  private http = inject(HttpClient);
  private destroyRef = inject(DestroyRef);

  sources = signal<SourceStatus[] | null>(null);
  failed = signal(false);

  ngOnInit(): void {
    timer(0, pollIntervalMs)
      .pipe(
        switchMap(() =>
          this.http
            .get<{ sources: SourceStatus[] }>("/api/status/ingest")
            .pipe(catchError(() => of(null))),
        ),
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe((res) => {
        this.failed.set(res === null);
        if (res !== null) {
          this.sources.set(res.sources);
        }
      });
  }
}
