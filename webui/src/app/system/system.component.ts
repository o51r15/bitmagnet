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
import { catchError, of, switchMap, timer } from "rxjs";
import { AppModule } from "../app.module";
import { HealthModule } from "../health/health.module";
import { HealthService } from "../health/health.service";
import { DocumentTitleComponent } from "../layout/document-title.component";
import { FilesizePipe } from "../pipes/filesize.pipe";
import { TimeAgoPipe } from "../pipes/time-ago.pipe";
import { UI } from "../ui";
import { SystemLogsComponent } from "./system-logs.component";
import { SystemInfo, SystemService } from "./system.service";

const pollMs = 15_000;

@Component({
  selector: "app-system",
  imports: [
    AppModule,
    ...UI,
    HealthModule,
    DocumentTitleComponent,
    FilesizePipe,
    TimeAgoPipe,
    SystemLogsComponent,
  ],
  templateUrl: "./system.component.html",
  styleUrl: "./system.component.scss",
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SystemComponent implements OnInit {
  private destroyRef = inject(DestroyRef);
  system = inject(SystemService);
  health = toSignal(inject(HealthService).result$);

  info = signal<SystemInfo | null>(null);
  failed = signal(false);
  confirmRestart = signal(false);

  workers = computed(() =>
    [...(this.info()?.workers ?? [])].sort((a, b) =>
      a.key.localeCompare(b.key),
    ),
  );

  ngOnInit(): void {
    timer(0, pollMs)
      .pipe(
        switchMap(() => this.system.info().pipe(catchError(() => of(null)))),
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe((i) => {
        this.failed.set(i === null);
        if (i) this.info.set(i);
      });
  }

  restart(): void {
    if (!this.confirmRestart()) {
      this.confirmRestart.set(true);
      return;
    }
    this.confirmRestart.set(false);
    void this.system.restart();
  }
}
