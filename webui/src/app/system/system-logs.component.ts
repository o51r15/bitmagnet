import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  inject,
  OnInit,
  signal,
  viewChild,
} from "@angular/core";
import { takeUntilDestroyed } from "@angular/core/rxjs-interop";
import { TranslocoDirective } from "@jsverse/transloco";
import { catchError, filter, of, switchMap, timer } from "rxjs";
import { DatePipe } from "@angular/common";
import { SectionCardComponent } from "../ui/section-card.component";
import { LogEntry, LogLevel, SystemService } from "./system.service";

const pollMs = 3000;
/** Entries kept on screen; older ones scroll away. */
const keep = 500;

export const logLevels: LogLevel[] = ["debug", "info", "warn", "error"];

/** key=value pairs of an entry's structured fields. */
export function formatLogFields(e: LogEntry): string {
  return Object.entries(e.fields ?? {})
    .map(([k, v]) => `${k}=${typeof v === "string" ? v : JSON.stringify(v)}`)
    .join(" ");
}

/** Formats one entry as a single line, for Copy. */
export function formatLogLine(e: LogEntry): string {
  const logger = e.logger ? ` ${e.logger}` : "";
  const fields = e.fields ? " " + formatLogFields(e) : "";
  return `${e.time} ${e.level.toUpperCase()}${logger}: ${e.message}${fields}`;
}

/**
 * Recent log lines from the running process (kept in memory, nothing on disk).
 * Secrets are already masked by the server.
 */
@Component({
  selector: "app-system-logs",
  imports: [TranslocoDirective, SectionCardComponent, DatePipe],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <ng-container *transloco="let t">
      <app-section-card
        [title]="t('system.logs.title')"
        [subtitle]="
          appLevel()
            ? t('system.logs.subtitle', { level: appLevel() })
            : t('system.logs.subtitle_plain')
        "
        icon="article"
        flush
      >
        <div card-actions class="actions">
          <div
            class="bm-segmented"
            role="group"
            [attr.aria-label]="t('system.logs.level')"
          >
            @for (l of levels; track l) {
              <button
                type="button"
                [class.on]="level() === l"
                [attr.aria-pressed]="level() === l"
                (click)="setLevel(l)"
              >
                {{ t("system.logs.levels." + l) }}
              </button>
            }
          </div>
          <button
            type="button"
            class="bm-btn bm-btn-ghost bm-btn-sm"
            (click)="paused.set(!paused())"
            [attr.aria-pressed]="paused()"
          >
            <span class="bm-ico bm-ico-sm">{{
              paused() ? "play_arrow" : "pause"
            }}</span>
            {{ paused() ? t("system.logs.resume") : t("system.logs.pause") }}
          </button>
          <button
            type="button"
            class="bm-btn bm-btn-ghost bm-btn-sm"
            (click)="copy()"
            [disabled]="!entries().length"
          >
            <span class="bm-ico bm-ico-sm">{{
              copied() ? "check" : "content_copy"
            }}</span>
            {{ copied() ? t("system.logs.copied") : t("system.logs.copy") }}
          </button>
        </div>
        <div class="log" #log role="log" aria-live="off">
          @for (e of entries(); track e.seq) {
            <div class="line lvl-{{ e.level }}">
              <span class="time">{{ e.time | date: "HH:mm:ss" }}</span>
              <span class="lvl">{{ e.level }}</span>
              @if (e.logger) {
                <span class="logger">{{ e.logger }}</span>
              }
              <span class="msg">{{ e.message }}</span>
              @if (e.fields) {
                <span class="fields">{{ fieldText(e) }}</span>
              }
            </div>
          } @empty {
            <div class="empty">
              {{
                failed() ? t("system.logs.unavailable") : t("system.logs.empty")
              }}
            </div>
          }
        </div>
      </app-section-card>
    </ng-container>
  `,
  styles: `
    :host {
      display: block;
      margin-top: var(--space-4);
    }
    .actions {
      display: flex;
      flex-wrap: wrap;
      gap: var(--space-2);
      align-items: center;
    }
    .log {
      height: 360px;
      overflow: auto;
      padding: var(--space-2) var(--space-4);
      background: var(--bg);
      border-top: 1px solid var(--border);
      font-family: var(--font-mono);
      font-size: var(--fs-xs);
      line-height: 1.6;
    }
    .line {
      padding-left: 2em;
      text-indent: -2em;
      word-break: break-word;
      > span {
        margin-right: var(--space-2);
      }
    }
    .lvl {
      display: inline-block;
      text-indent: 0;
    }
    .time,
    .logger,
    .fields {
      color: var(--text-muted);
    }
    .lvl {
      min-width: 3.2em;
      text-transform: uppercase;
      color: var(--info-fg);
    }
    .lvl-warn .lvl {
      color: var(--warn-fg);
    }
    .lvl-error .lvl,
    .lvl-dpanic .lvl,
    .lvl-panic .lvl,
    .lvl-fatal .lvl {
      color: var(--danger-fg);
    }
    .lvl-debug .lvl {
      color: var(--text-muted);
    }
    .msg {
      color: var(--text);
    }
    .empty {
      padding: var(--space-4) 0;
      color: var(--text-muted);
      font-family: var(--font);
    }
  `,
})
export class SystemLogsComponent implements OnInit {
  private system = inject(SystemService);
  private destroyRef = inject(DestroyRef);
  private logEl = viewChild<ElementRef<HTMLElement>>("log");

  readonly levels = logLevels;
  readonly level = signal<LogLevel>("info");
  readonly entries = signal<LogEntry[]>([]);
  readonly appLevel = signal<string>("");
  readonly paused = signal(false);
  readonly failed = signal(false);
  readonly copied = signal(false);
  private cursor = 0;

  ngOnInit(): void {
    timer(0, pollMs)
      .pipe(
        filter(() => !this.paused() && document.visibilityState !== "hidden"),
        switchMap(() =>
          this.system
            .logs(this.cursor, this.level())
            .pipe(catchError(() => of(null))),
        ),
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe((res) => {
        this.failed.set(res === null);
        if (!res) return;
        this.appLevel.set(res.level ?? "");
        this.cursor = res.cursor;
        if (!res.entries.length) return;
        const el = this.logEl()?.nativeElement;
        const atBottom =
          !el || el.scrollHeight - el.scrollTop - el.clientHeight < 24;
        this.entries.update((cur) => [...cur, ...res.entries].slice(-keep));
        if (atBottom && el) {
          requestAnimationFrame(() => (el.scrollTop = el.scrollHeight));
        }
      });
  }

  setLevel(l: LogLevel): void {
    if (l === this.level()) return;
    this.level.set(l);
    // Re-read the buffer at the new level.
    this.cursor = 0;
    this.entries.set([]);
  }

  fieldText(e: LogEntry): string {
    return formatLogFields(e);
  }

  copy(): void {
    const text = this.entries().map(formatLogLine).join("\n");
    void navigator.clipboard?.writeText(text).then(() => {
      this.copied.set(true);
      setTimeout(() => this.copied.set(false), 1500);
    });
  }
}
