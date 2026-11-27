import { HttpErrorResponse } from "@angular/common/http";
import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  HostListener,
  inject,
  OnInit,
  signal,
  viewChild,
} from "@angular/core";
import { takeUntilDestroyed } from "@angular/core/rxjs-interop";
import { TranslocoService } from "@jsverse/transloco";
import { EMPTY, Subject, switchMap, timer } from "rxjs";
import { catchError, filter } from "rxjs/operators";
import { AppModule } from "../app.module";
import { ErrorsService } from "../errors/errors.service";
import { DocumentTitleComponent } from "../layout/document-title.component";
import { apiErrorMessage } from "../util/api-error";
import { ProwlarrConnectComponent } from "./prowlarr-connect.component";
import { ProwlarrIndexersComponent } from "./prowlarr-indexers.component";
import {
  ConnectionInfo,
  IndexerSelection,
  IndexerView,
  ProwlarrService,
} from "./prowlarr.service";

const pollMs = 2000;

/**
 * Prowlarr page: connect, then choose which indexers bitmagnet crawls.
 * Everything applies immediately; no restart or config file needed.
 */
@Component({
  selector: "app-prowlarr",
  imports: [
    AppModule,
    DocumentTitleComponent,
    ProwlarrConnectComponent,
    ProwlarrIndexersComponent,
  ],
  templateUrl: "./prowlarr.component.html",
  styleUrl: "./prowlarr.component.scss",
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProwlarrComponent implements OnInit {
  private prowlarr = inject(ProwlarrService);
  private errors = inject(ErrorsService);
  private transloco = inject(TranslocoService);
  private destroyRef = inject(DestroyRef);

  info = signal<ConnectionInfo | null>(null);
  indexers = signal<IndexerView[] | null>(null);
  loadError = signal<string | null>(null);
  editingConnection = signal(false);
  saving = signal(false);
  importing = signal(false);

  private table = viewChild(ProwlarrIndexersComponent);
  private reload$ = new Subject<void>();

  ngOnInit() {
    this.loadConnection();

    // Reload the list on demand, and keep polling while any test is running.
    this.reload$
      .pipe(
        switchMap(() =>
          this.prowlarr.indexers().pipe(
            catchError((err: HttpErrorResponse) => {
              this.loadError.set(
                apiErrorMessage(err, this.t("errors.load_indexers")),
              );
              return EMPTY;
            }),
          ),
        ),
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe((list) => {
        this.loadError.set(null);
        this.indexers.set(list);
        if (list.some((i) => i.testing)) {
          timer(pollMs)
            .pipe(
              filter(() => !this.saving()),
              takeUntilDestroyed(this.destroyRef),
            )
            .subscribe(() => this.reload$.next());
        }
      });
  }

  private t(key: string, params?: Record<string, unknown>): string {
    return this.transloco.translate(`prowlarr.${key}`, params);
  }

  loadConnection() {
    this.prowlarr.connection().subscribe({
      next: (info) => {
        this.info.set(info);
        this.editingConnection.set(false);
        if (info.origin !== "none") {
          this.reload$.next();
        }
      },
      error: (err: HttpErrorResponse) =>
        this.loadError.set(
          apiErrorMessage(err, this.t("errors.load_connection")),
        ),
    });
  }

  test(ids: number[]) {
    this.prowlarr.testIndexers(ids).subscribe({
      next: () => this.reload$.next(),
      error: (err: HttpErrorResponse) =>
        this.errors.addError(apiErrorMessage(err, this.t("errors.test"))),
    });
  }

  save(selections: IndexerSelection[]) {
    this.saving.set(true);
    this.prowlarr.saveIndexers(selections).subscribe({
      next: () => {
        this.saving.set(false);
        this.table()?.markSaved();
        this.loadConnection();
      },
      error: (err: HttpErrorResponse) => {
        this.saving.set(false);
        this.errors.addError(apiErrorMessage(err, this.t("errors.save")));
      },
    });
  }

  crawl(id: number) {
    this.prowlarr.crawl([id]).subscribe({
      next: () =>
        timer(5000)
          .pipe(takeUntilDestroyed(this.destroyRef))
          .subscribe(() => this.reload$.next()),
      error: (err: HttpErrorResponse) =>
        this.errors.addError(apiErrorMessage(err, this.t("errors.crawl"))),
    });
  }

  importYaml() {
    this.importing.set(true);
    this.prowlarr.importYaml().subscribe({
      next: () => {
        this.importing.set(false);
        this.loadConnection();
      },
      error: (err: HttpErrorResponse) => {
        this.importing.set(false);
        this.errors.addError(apiErrorMessage(err, this.t("errors.import")));
      },
    });
  }

  hasUnsavedChanges(): boolean {
    return this.table()?.dirty() ?? false;
  }

  @HostListener("window:beforeunload", ["$event"])
  onBeforeUnload(e: BeforeUnloadEvent) {
    if (this.hasUnsavedChanges()) {
      e.preventDefault();
    }
  }
}
