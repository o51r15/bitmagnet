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
import { DatePipe, DecimalPipe } from "@angular/common";
import { TranslocoDirective } from "@jsverse/transloco";
import { catchError, exhaustMap, of, switchMap, timer } from "rxjs";
import { SectionCardComponent } from "../ui/section-card.component";
import { TimeAgoPipe } from "../pipes/time-ago.pipe";
import { SettingsService } from "./settings.service";

export interface TypeCount {
  type: string;
  waiting: number;
  titles: number;
  noMatch: number;
  notQueued: number;
}

export interface BacklogStatus {
  /** Waiting, due and no-match counts cover the ticked types only. */
  waiting: number;
  due: number;
  noMatch: number;
  status: string;
  error?: string;
  lastRound?: string;
  lookedToday: number;
  matchedToday: number;
  speed: string;
  paused: boolean;
  /** Pace at this speed when running, paused or not. */
  perDay: number;
  daysLeft?: number;
  enqueuing: boolean;
  /** Types chosen for lookups; empty means all of `eligible`. */
  types: string[];
  /** Types an enabled metadata server looks up. */
  eligible: string[];
  byType: TypeCount[];
  /** Ticked types held back: every server for them is at its backfill limit or paused. */
  blocked: { type: string; agents: string[]; until: string; reason: string }[];
}

/** Saved when every type is unticked: Selected() then matches nothing. */
const NO_TYPES = ["none"];

type Action = "queue" | "retry";

/**
 * The metadata lookup backlog, one row per type: tick what to look up, start
 * or pause, and queue or retry torrents of the ticked types.
 */
@Component({
  selector: "app-backlog-panel",
  imports: [
    TranslocoDirective,
    SectionCardComponent,
    DecimalPipe,
    DatePipe,
    TimeAgoPipe,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <ng-container *transloco="let t; prefix: 'settings.backlog'">
      <app-section-card
        [title]="t('title')"
        [subtitle]="t('subtitle')"
        icon="hourglass_top"
      >
        @if (status(); as s) {
          <div class="controls">
            @if (running(s)) {
              <button
                type="button"
                class="bm-btn bm-btn-sm"
                [disabled]="saving()"
                (click)="setRunning(s, false)"
              >
                <span class="bm-ico bm-ico-sm">pause</span>{{ t("pause") }}
              </button>
            } @else {
              <button
                type="button"
                class="bm-btn bm-btn-primary bm-btn-sm"
                [disabled]="saving()"
                (click)="setRunning(s, true)"
              >
                <span class="bm-ico bm-ico-sm">play_arrow</span>{{ t("start") }}
              </button>
            }
            <label class="speed">
              {{ t("speed_label") }}
              <select
                class="bm-select"
                [value]="s.speed"
                [disabled]="saving()"
                (change)="setSpeed($any($event.target).value)"
              >
                @for (sp of speeds(s); track sp) {
                  <option [value]="sp" [selected]="sp === s.speed">
                    {{ t("speed." + sp) }}
                  </option>
                }
              </select>
            </label>
          </div>

          <div class="stats">
            <div>
              <span class="num">{{ s.waiting | number }}</span><span
                class="lbl"
                >{{ t("waiting") }}</span
              >
            </div>
            <div>
              <span class="num">{{
                s.perDay ? (s.perDay | number) : "—"
              }}</span><span class="lbl">{{ t("per_day") }}</span>
            </div>
            <div>
              <span class="num">{{ s.noMatch | number }}</span><span
                class="lbl"
                >{{ t("no_match") }}</span
              >
            </div>
          </div>
          <p class="line">
            <span class="bm-dot bm-dot-{{ tone(s) }}"></span>
            {{ t("status." + s.status) }}
            @if (s.daysLeft && s.waiting > 0) {
              · {{ t("days_left", { days: (s.daysLeft | number: "1.0-1") }) }}
            }
            @if (s.lastRound) {
              · {{ t("last_round") }} {{ s.lastRound | timeAgo }}
            }
            @if (s.error) {
              <span class="err">{{ s.error }}</span>
            }
          </p>

          <table class="types">
            <thead>
              <tr>
                <th>{{ t("col_lookup") }}</th>
                <th class="n">{{ t("col_queued") }}</th>
                <th class="n">{{ t("col_not_queued") }}</th>
                <th class="n">{{ t("col_no_match") }}</th>
                <th>{{ t("col_status") }}</th>
              </tr>
            </thead>
            <tbody>
              @for (ty of s.eligible; track ty) {
                @let c = count(s, ty);
                <tr [class.off]="!chosen(s, ty)">
                  <td>
                    <label class="type">
                      <input
                        type="checkbox"
                        [checked]="chosen(s, ty)"
                        [disabled]="saving()"
                        (change)="toggle(s, ty, $any($event.target).checked)"
                      />
                      {{ t("type." + ty) }}
                    </label>
                  </td>
                  @if (c) {
                    <td class="n">
                      {{ c.waiting | number }}
                      <span class="hint">{{
                        t("titles", { titles: (c.titles | number) })
                      }}</span>
                    </td>
                    <td class="n">{{ c.notQueued | number }}</td>
                    <td class="n">{{ c.noMatch | number }}</td>
                  } @else {
                    <td class="n muted" [attr.title]="t('counting')">…</td>
                    <td class="n muted">…</td>
                    <td class="n muted">…</td>
                  }
                  <td>
                    @let b = blockedFor(s, ty);
                    @if (!chosen(s, ty)) {
                      <span class="muted">{{ t("row.off") }}</span>
                    } @else if (b) {
                      <span class="warn">
                        <span class="bm-dot bm-dot-warn"></span>
                        {{
                          t("row." + b.reason, {
                            agents: b.agents.join(", "),
                            time: (b.until | date: "shortTime"),
                          })
                        }}
                      </span>
                    } @else if (running(s)) {
                      <span
                        ><span class="bm-dot bm-dot-ok"></span>
                        {{ t("row.running") }}</span
                      >
                    } @else {
                      <span class="muted">{{ t("row.paused") }}</span>
                    }
                  </td>
                </tr>
              }
            </tbody>
          </table>
          <p class="hint">
            {{ s.byType?.length ? t("counts_note") : t("counting") }}
          </p>
          @if (saveError()) {
            <p class="err">{{ saveError() }}</p>
          }

          <div class="actions">
            @if (s.enqueuing) {
              <p class="line muted">{{ t("enqueuing") }}</p>
            } @else if (pending(); as p) {
              <span>
                @if (preview() === null) {
                  …
                } @else if (preview() === 0) {
                  {{ t("nothing", { types: typeNames(s, t) }) }}
                } @else {
                  {{
                    t("confirm_" + p, {
                      count: (preview() | number),
                      types: typeNames(s, t),
                    })
                  }}
                }
              </span>
              @if (preview()) {
                <button
                  type="button"
                  class="bm-btn bm-btn-primary bm-btn-sm"
                  [disabled]="busy()"
                  (click)="run(s, p)"
                >
                  {{ t("add") }}
                </button>
              }
              <button
                type="button"
                class="bm-btn bm-btn-ghost bm-btn-sm"
                (click)="pending.set(null)"
              >
                {{ t("cancel") }}
              </button>
            } @else {
              <button
                type="button"
                class="bm-btn bm-btn-sm"
                [disabled]="busy() || !ticked(s).length"
                (click)="ask(s, 'queue')"
              >
                <span class="bm-ico bm-ico-sm">playlist_add</span>
                {{ t("button_queue") }}
              </button>
              <button
                type="button"
                class="bm-btn bm-btn-sm"
                [disabled]="busy() || !ticked(s).length"
                (click)="ask(s, 'retry')"
              >
                <span class="bm-ico bm-ico-sm">refresh</span>
                {{ t("button_retry") }}
              </button>
              <span class="hint">{{
                ticked(s).length ? t("hint_actions") : t("no_types")
              }}</span>
            }
          </div>
          <p class="line muted">
            {{
              t("today", {
                matched: (s.matchedToday | number),
                looked: (s.lookedToday | number),
              })
            }}
          </p>
        } @else if (failed()) {
          <p class="err">{{ t("unavailable") }}</p>
        }
      </app-section-card>
    </ng-container>
  `,
  styles: `
    :host {
      display: block;
      margin-bottom: var(--space-4);
    }
    .controls {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: var(--space-3);
      margin-bottom: var(--space-3);
    }
    .speed {
      display: flex;
      align-items: center;
      gap: var(--space-2);
      font-size: var(--fs-sm);
    }
    .stats {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
      gap: var(--space-3);
      margin-bottom: var(--space-2);
    }
    .num {
      display: block;
      font-size: 20px;
      font-weight: 600;
      font-variant-numeric: tabular-nums;
      color: var(--text);
    }
    .lbl {
      font-size: var(--fs-xs);
      color: var(--text-muted);
    }
    .line {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 6px;
      margin: 0 0 var(--space-2);
      font-size: var(--fs-sm);
    }
    .muted {
      color: var(--text-muted);
    }
    .err {
      color: var(--danger-fg);
    }
    .warn {
      color: var(--warn-fg, var(--text));
    }
    .hint {
      color: var(--text-muted);
      font-size: var(--fs-xs);
    }
    table.types {
      width: 100%;
      border-collapse: collapse;
      margin-top: var(--space-3);
      font-size: var(--fs-sm);
    }
    .types th {
      text-align: left;
      font-weight: 600;
      font-size: var(--fs-xs);
      color: var(--text-muted);
      padding: 6px 8px;
      border-bottom: 1px solid var(--border);
    }
    .types td {
      padding: 6px 8px;
      border-bottom: 1px solid var(--border);
      vertical-align: middle;
    }
    .types .n {
      text-align: right;
      font-variant-numeric: tabular-nums;
      white-space: nowrap;
    }
    .types td.n .hint {
      display: block;
    }
    .types tr.off td {
      color: var(--text-muted);
    }
    .type {
      display: flex;
      align-items: center;
      gap: var(--space-2);
      cursor: pointer;
      white-space: nowrap;
    }
    .actions {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: var(--space-2);
      margin: var(--space-3) 0 var(--space-2);
      font-size: var(--fs-sm);
    }
  `,
})
export class BacklogPanelComponent implements OnInit {
  private http = inject(HttpClient);
  private destroyRef = inject(DestroyRef);
  private settings = inject(SettingsService);

  readonly status = signal<BacklogStatus | null>(null);
  readonly failed = signal(false);
  readonly pending = signal<Action | null>(null);
  readonly preview = signal<number | null>(null);
  readonly busy = signal(false);
  readonly saving = signal(false);
  readonly saveError = signal<string | null>(null);

  ngOnInit(): void {
    // exhaustMap: a slow answer is waited for, not cancelled by the next poll.
    timer(0, 10_000)
      .pipe(
        exhaustMap(() => this.fetch()),
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe((s) => this.show(s));
  }

  private fetch() {
    return this.http
      .get<BacklogStatus>("/api/metadata/backlog")
      .pipe(catchError(() => of(null)));
  }

  private show(s: BacklogStatus | null): void {
    this.failed.set(s === null);
    if (s) this.status.set(s);
  }

  /** Whether a type is ticked: no choice saved means every type. */
  chosen(s: BacklogStatus, type: string): boolean {
    return !s.types?.length || s.types.includes(type);
  }

  ticked(s: BacklogStatus): string[] {
    return s.eligible.filter((ty) => this.chosen(s, ty));
  }

  /** The type's counts, or null while they are still being counted. */
  count(s: BacklogStatus, type: string): TypeCount | null {
    return s.byType?.find((c) => c.type === type) ?? null;
  }

  blockedFor(s: BacklogStatus, type: string) {
    return s.blocked?.find((b) => b.type === type) ?? null;
  }

  running(s: BacklogStatus): boolean {
    return !s.paused && s.speed !== "off";
  }

  /** Speeds to offer; "off" only while it is the saved speed. */
  speeds(s: BacklogStatus): string[] {
    const all = ["slow", "normal", "custom"];
    return s.speed === "off" ? ["off", ...all] : all;
  }

  typeNames(s: BacklogStatus, t: (key: string) => string): string {
    return this.ticked(s)
      .map((ty) => t("type." + ty))
      .join(", ");
  }

  /** Saves the ticked types; all ticked is saved as "all" (empty). */
  toggle(s: BacklogStatus, type: string, on: boolean): void {
    const ticked = s.eligible.filter((ty) =>
      ty === type ? on : this.chosen(s, ty),
    );
    const types =
      ticked.length === s.eligible.length
        ? []
        : ticked.length === 0
          ? NO_TYPES
          : ticked;

    this.pending.set(null);
    this.save({ "metadata_backlog.types": types });
  }

  /** Start unpauses, and turns a speed of "off" into normal. */
  setRunning(s: BacklogStatus, on: boolean): void {
    const set: Record<string, unknown> = { "metadata_backlog.paused": !on };
    if (on && s.speed === "off") set["metadata_backlog.speed"] = "normal";
    this.save(set);
  }

  setSpeed(speed: string): void {
    this.save({ "metadata_backlog.speed": speed });
  }

  private save(set: Record<string, unknown>): void {
    this.saving.set(true);
    this.saveError.set(null);
    this.settings
      .apply({ set })
      .pipe(switchMap(() => this.fetch()))
      .subscribe({
        next: (fresh) => {
          this.saving.set(false);
          this.show(fresh);
        },
        error: (e: unknown) => {
          this.saving.set(false);
          this.saveError.set(errorText(e));
        },
      });
  }

  tone(s: BacklogStatus): string {
    switch (s.status) {
      case "error":
        return "danger";
      case "off":
      case "yielding":
        return "warn";
      case "working":
      case "looked_up":
        return "ok";
      default:
        return "info";
    }
  }

  ask(s: BacklogStatus, action: Action): void {
    this.pending.set(action);
    this.preview.set(null);
    this.http
      .post<{ count: number }>("/api/metadata/backlog/enqueue", {
        action,
        types: this.ticked(s),
        preview: true,
      })
      .subscribe({
        next: (r) => this.preview.set(r.count),
        error: (e: unknown) => {
          this.pending.set(null);
          this.saveError.set(errorText(e));
        },
      });
  }

  run(s: BacklogStatus, action: Action): void {
    this.busy.set(true);
    this.http
      .post("/api/metadata/backlog/enqueue", {
        action,
        types: this.ticked(s),
        preview: false,
      })
      .subscribe({
        next: () => {
          this.busy.set(false);
          this.pending.set(null);
          this.status.update((st) => (st ? { ...st, enqueuing: true } : st));
        },
        error: (e: unknown) => {
          this.busy.set(false);
          this.saveError.set(errorText(e));
        },
      });
  }
}

function errorText(e: unknown): string {
  return e instanceof HttpErrorResponse
    ? ((e.error as { error?: string } | null)?.error ?? e.message)
    : String(e);
}
