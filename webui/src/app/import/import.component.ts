import {
  ChangeDetectionStrategy,
  Component,
  inject,
  OnDestroy,
  signal,
} from "@angular/core";
import {
  HttpClient,
  HttpErrorResponse,
  HttpEventType,
} from "@angular/common/http";
import { Subscription } from "rxjs";
import { AppModule } from "../app.module";
import { DocumentTitleComponent } from "../layout/document-title.component";
import { FilesizePipe } from "../pipes/filesize.pipe";
import { SectionCardComponent } from "../ui";
import { apiErrorMessage } from "../util/api-error";

export interface TableStats {
  name: string;
  rows: number;
  bad: number;
  columns: string[] | null;
  hashColumn: string;
}

export interface SampleRow {
  infoHash: string;
  name: string;
  size: number;
  category: string;
}

export interface Analysis {
  format: string;
  tables: TableStats[] | null;
  table: string;
  rows: number;
  bad: number;
  complete: boolean;
  estimated: number;
  categories: Record<string, number>;
  samples: SampleRow[] | null;
}

export interface Upload {
  id: string;
  fileName: string;
  size: number;
  format: string;
  compression?: string;
  analysis?: Analysis;
  error?: string;
}

export interface ImportJob {
  id: string;
  source: string;
  sourceName: string;
  fileName: string;
  format: string;
  table: string;
  phase: string;
  bytesTotal: number;
  bytesRead: number;
  imported: number;
  merged: number;
  failed: number;
  skipped: number;
  removed: number;
  warning?: string;
  error?: string;
  startedAt: string;
  finishedAt?: string;
}

export interface ImportSource {
  source: string;
  name: string;
}

export interface Removal {
  source: string;
  name: string;
  links: number;
  deleted: number;
  total: number;
  running: boolean;
  error?: string;
}

interface StatusResponse {
  active: boolean;
  job: ImportJob | null;
  history: ImportJob[] | null;
  sources: ImportSource[] | null;
  removal: Removal | null;
  uploads: Upload[] | null;
}

interface RemovalCounts {
  links: number;
  shared: number;
  estimated: boolean;
}

interface CategoryOption {
  key: string;
  count: number;
  selected: boolean;
}

type Phase = "upload" | "uploading" | "configure" | "importing" | "done";

@Component({
  selector: "app-import",
  imports: [
    AppModule,
    DocumentTitleComponent,
    SectionCardComponent,
    FilesizePipe,
  ],
  templateUrl: "./import.component.html",
  styleUrl: "./import.component.scss",
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ImportComponent implements OnDestroy {
  private http = inject(HttpClient);

  phase = signal<Phase>("upload");
  error = signal<string | null>(null);
  busy = signal(false);

  selectedFile = signal<File | null>(null);
  uploadPercent = signal(0);
  upload = signal<Upload | null>(null);
  categories = signal<CategoryOption[]>([]);
  sourceName = signal("");

  job = signal<ImportJob | null>(null);
  history = signal<ImportJob[]>([]);
  sources = signal<ImportSource[]>([]);
  removal = signal<Removal | null>(null);
  /** Uploads checked but not imported yet (kept for a day). */
  pending = signal<Upload[]>([]);

  // "Remove this import"
  removing = signal<string | null>(null);
  removalCounts = signal<RemovalCounts | null>(null);
  removeConfirm = signal("");

  private pollTimer: ReturnType<typeof setInterval> | null = null;
  private uploadSub: Subscription | null = null;

  constructor() {
    this.refresh();
    this.pollTimer = setInterval(() => this.refresh(), 2000);
  }

  ngOnDestroy(): void {
    if (this.pollTimer) clearInterval(this.pollTimer);
    this.uploadSub?.unsubscribe();
  }

  /** Imports with no history entry: made before history was kept. */
  olderSources(): ImportSource[] {
    const known = new Set(this.history().map((j) => j.source));
    return this.sources().filter((s) => !known.has(s.source));
  }

  private refresh(): void {
    this.http.get<StatusResponse>("/api/import/status").subscribe({
      next: (r) => {
        this.history.set(r.history ?? []);
        this.sources.set(r.sources ?? []);
        this.removal.set(r.removal);
        this.pending.set(r.uploads ?? []);

        const job = r.job;
        if (!job) return;
        this.job.set(job);

        if (job.phase === "importing") {
          this.phase.set("importing");
        } else if (this.phase() === "importing") {
          if (job.phase === "failed") {
            this.error.set(job.error ?? "Import failed");
            this.phase.set("upload");
          } else {
            this.phase.set("done");
          }
        }
      },
      error: () => {
        // keep polling; the server may be restarting
      },
    });
  }

  onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files.length > 0) {
      this.selectedFile.set(input.files[0]);
      this.error.set(null);
    }
  }

  uploadFile(): void {
    const file = this.selectedFile();
    if (!file) return;

    this.error.set(null);
    this.uploadPercent.set(0);
    this.phase.set("uploading");

    const form = new FormData();
    form.append("file", file);

    this.uploadSub = this.http
      .post<Upload>("/api/import/upload", form, {
        reportProgress: true,
        observe: "events",
      })
      .subscribe({
        next: (ev) => {
          if (ev.type === HttpEventType.UploadProgress && ev.total) {
            this.uploadPercent.set(Math.round((100 * ev.loaded) / ev.total));
          } else if (ev.type === HttpEventType.Response && ev.body) {
            this.useUpload(ev.body);
          }
        },
        error: (err: HttpErrorResponse) => {
          this.error.set(apiErrorMessage(err, "The upload failed"));
          this.phase.set("upload");
        },
      });
  }

  resume(u: Upload): void {
    this.sourceName.set("");
    this.useUpload(u);
  }

  discardPending(u: Upload): void {
    this.http.delete(`/api/import/uploads/${u.id}`).subscribe(() => {
      this.pending.update((list) => list.filter((p) => p.id !== u.id));
    });
  }

  cancelUpload(): void {
    this.uploadSub?.unsubscribe();
    this.phase.set("upload");
  }

  private useUpload(u: Upload): void {
    this.upload.set(u);
    if (u.error || !u.analysis) {
      this.error.set(u.error ?? "The file could not be read");
    } else {
      this.error.set(null);
    }

    const cats = Object.entries(u.analysis?.categories ?? {}).map(
      ([key, count]) => ({ key, count, selected: true }),
    );
    cats.sort((a, b) => b.count - a.count);
    this.categories.set(cats);

    if (!this.sourceName()) {
      const base = u.fileName
        .replace(/\.(gz|bz2)$/i, "")
        .replace(/\.[a-z0-9]+$/i, "")
        .replace(/[^a-zA-Z0-9_-]+/g, "_")
        .slice(0, 64);
      this.sourceName.set(base);
    }

    this.phase.set("configure");
  }

  pickTable(table: string): void {
    const u = this.upload();
    if (!u) return;
    this.busy.set(true);
    this.http
      .post<Upload>(`/api/import/uploads/${u.id}/analyze`, { table })
      .subscribe({
        next: (r) => {
          this.busy.set(false);
          this.useUpload(r);
        },
        error: (err: HttpErrorResponse) => {
          this.busy.set(false);
          this.error.set(apiErrorMessage(err, "The table could not be read"));
        },
      });
  }

  toggleCategory(key: string): void {
    this.categories.update((cats) =>
      cats.map((c) => (c.key === key ? { ...c, selected: !c.selected } : c)),
    );
  }

  setAll(selected: boolean): void {
    this.categories.update((cats) => cats.map((c) => ({ ...c, selected })));
  }

  sourceValid(): boolean {
    return /^[a-zA-Z0-9_-]{1,64}$/.test(this.sourceName().trim());
  }

  sourceExists(): boolean {
    const key = "import-" + this.sourceName().trim();
    return this.sources().some((s) => s.source === key);
  }

  startImport(): void {
    const u = this.upload();
    if (!u || !this.sourceValid()) return;

    const selected = this.categories()
      .filter((c) => c.selected)
      .map((c) => c.key);
    const all = selected.length === this.categories().length;

    this.busy.set(true);
    this.error.set(null);
    this.http
      .post<{ job: ImportJob }>("/api/import/execute", {
        uploadId: u.id,
        sourceName: this.sourceName().trim(),
        categories: all ? [] : selected,
        table: u.analysis?.table ?? "",
      })
      .subscribe({
        next: (r) => {
          this.busy.set(false);
          this.job.set(r.job);
          this.phase.set("importing");
        },
        error: (err: HttpErrorResponse) => {
          this.busy.set(false);
          this.error.set(apiErrorMessage(err, "The import could not start"));
        },
      });
  }

  cancelImport(): void {
    this.http.post("/api/import/cancel", {}).subscribe();
  }

  discard(): void {
    const u = this.upload();
    if (u) this.http.delete(`/api/import/uploads/${u.id}`).subscribe();
    this.reset();
  }

  reset(): void {
    this.phase.set("upload");
    this.upload.set(null);
    this.categories.set([]);
    this.sourceName.set("");
    this.selectedFile.set(null);
    this.error.set(null);
  }

  progress(job: ImportJob): number {
    if (!job.bytesTotal) return 0;
    return Math.min(100, Math.round((100 * job.bytesRead) / job.bytesTotal));
  }

  elapsed(job: ImportJob): string {
    const end = job.finishedAt
      ? new Date(job.finishedAt).getTime()
      : Date.now();
    const secs = Math.max(
      0,
      Math.floor((end - new Date(job.startedAt).getTime()) / 1000),
    );
    if (secs < 60) return `${secs}s`;
    const mins = Math.floor(secs / 60);
    if (mins < 60) return `${mins}m ${secs % 60}s`;
    return `${Math.floor(mins / 60)}h ${mins % 60}m`;
  }

  tone(phase: string): string {
    switch (phase) {
      case "complete":
        return "ok";
      case "failed":
        return "danger";
      case "cancelled":
      case "removed":
        return "neutral";
      default:
        return "info";
    }
  }

  // ---- remove an import ----

  openRemove(source: string): void {
    this.removing.set(source);
    this.removalCounts.set(null);
    this.removeConfirm.set("");
    this.http
      .get<RemovalCounts>(
        `/api/import/sources/${encodeURIComponent(source)}/removal`,
      )
      .subscribe({
        next: (c) => this.removalCounts.set(c),
        error: (err: HttpErrorResponse) => {
          this.error.set(apiErrorMessage(err, "Could not count the torrents"));
          this.removing.set(null);
        },
      });
  }

  nameOf(source: string): string {
    return source.replace(/^import-/, "");
  }

  confirmRemove(): void {
    const source = this.removing();
    if (!source) return;
    this.busy.set(true);
    this.http
      .post<{ removal: Removal }>(
        `/api/import/sources/${encodeURIComponent(source)}/remove`,
        { confirm: this.removeConfirm().trim() },
      )
      .subscribe({
        next: (r) => {
          this.busy.set(false);
          this.removal.set(r.removal);
          this.removing.set(null);
        },
        error: (err: HttpErrorResponse) => {
          this.busy.set(false);
          this.error.set(apiErrorMessage(err, "The removal could not start"));
        },
      });
  }
}
