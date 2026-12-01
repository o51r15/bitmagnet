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
import { catchError, of, switchMap, timer } from "rxjs";
import { SectionCardComponent } from "../ui/section-card.component";
import { TimeAgoPipe } from "../pipes/time-ago.pipe";
import { SettingsService } from "./settings.service";

export interface BacklogStatus {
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
  perDay: number;
  daysLeft?: number;
  enqueuing: boolean;
  /** Types chosen for backfill; empty means all of `eligible`. */
  types: string[];
  /** Types an enabled metadata server looks up. */
  eligible: string[];
  byType: { type: string; waiting: number; titles: number }[];
  /** Chosen types held back: every server for them is at its backfill limit or paused. */
  blocked: { type: string; agents: string[]; until: string; reason: string }[];
}

/** Saved when every type is unticked: Selected() then matches nothing. */
const NO_TYPES = ["none"];

type Scope = "imports" | "all";

/**
 * The metadata lookup backlog: how much is waiting, how fast it goes, and the
 * buttons that add torrents to it (backfill of old imports, re-check).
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
          <div class="stats">
            <div>
              <span class="num">{{ s.waiting | number }}</span><span
                class="lbl"
                >{{ t("waiting") }}</span
              >
            </div>
            <div>
              <span class="num">{{ s.noMatch | number }}</span><span
                class="lbl"
                >{{ t("no_match") }}</span
              >
            </div>
            <div>
              <span class="num">{{ s.matchedToday | number }}</span><span
                class="lbl"
                >{{
                  t("matched_today", { looked: (s.lookedToday | number) })
                }}</span
              >
            </div>
            <div>
              <span class="num">{{
                s.perDay ? (s.perDay | number) : "—"
              }}</span><span class="lbl">{{ t("per_day") }}</span>
            </div>
          </div>
          <p class="line">
            <span class="bm-dot bm-dot-{{ tone(s) }}"></span>
            {{ t("status." + s.status) }}
            @if (s.daysLeft && s.waiting > 0 && s.perDay > 0) {
              · {{ t("days_left", { days: (s.daysLeft | number: "1.0-1") }) }}
            }
            @if (s.lastRound) {
              · {{ t("last_round") }} {{ s.lastRound | timeAgo }}
            }
            @if (s.error) {
              <span class="err">{{ s.error }}</span>
            }
          </p>
          @if (s.enqueuing) {
            <p class="line muted">{{ t("enqueuing") }}</p>
          }

          <div class="types">
            <span class="types-title">{{ t("types_title") }}</span>
            <span class="hint">{{ t("types_hint") }}</span>
            @for (ty of s.eligible; track ty) {
              <label class="type">
                <input
                  type="checkbox"
                  [checked]="chosen(s, ty)"
                  [disabled]="saving()"
                  (change)="toggle(s, ty, $any($event.target).checked)"
                />
                <span class="type-name">{{ t("type." + ty) }}</span>
                @if (count(s, ty); as c) {
                  <span class="hint">{{
                    t("type_counts", {
                      waiting: (c.waiting | number),
                      titles: (c.titles | number),
                    })
                  }}</span>
                }
              </label>
            }
            @for (b of s.blocked; track b.type) {
              <p class="line warn">
                <span class="bm-dot bm-dot-warn"></span>
                {{
                  t("blocked_" + b.reason, {
                    type: t("type." + b.type),
                    agents: b.agents.join(", "),
                    time: (b.until | date: "shortTime"),
                  })
                }}
              </p>
            }
            @if (saveError()) {
              <span class="err">{{ saveError() }}</span>
            }
          </div>
        } @else if (failed()) {
          <p class="err">{{ t("unavailable") }}</p>
        }

        <div class="actions">
          @for (scope of scopes; track scope) {
            <div class="action">
              @if (pending() === scope) {
                <span>{{
                  t("confirm_" + scope, { count: (preview() ?? 0 | number) })
                }}</span>
                <button
                  type="button"
                  class="bm-btn bm-btn-primary bm-btn-sm"
                  [disabled]="!preview() || busy()"
                  (click)="run(scope)"
                >
                  {{ t("add") }}
                </button>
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
                  [disabled]="busy() || status()?.enqueuing"
                  (click)="ask(scope)"
                >
                  <span class="bm-ico bm-ico-sm">{{
                    scope === "imports" ? "history" : "refresh"
                  }}</span>
                  {{ t("button_" + scope) }}
                </button>
                <span class="hint">{{ t("hint_" + scope) }}</span>
              }
            </div>
          }
        </div>
      </app-section-card>
    </ng-container>
  `,
  styles: `
    :host {
      display: block;
      margin-bottom: var(--space-4);
    }
    .stats {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(130px, 1fr));
      gap: var(--space-3);
      margin-bottom: var(--space-3);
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
    .actions {
      display: flex;
      flex-direction: column;
      gap: var(--space-2);
      margin-top: var(--space-3);
    }
    .action {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: var(--space-2);
      font-size: var(--fs-sm);
    }
    .hint {
      color: var(--text-muted);
      font-size: var(--fs-xs);
    }
    .types {
      display: flex;
      flex-direction: column;
      gap: 6px;
      margin: var(--space-3) 0;
      padding-top: var(--space-3);
      border-top: 1px solid var(--border);
    }
    .types-title {
      font-weight: 600;
      font-size: var(--fs-sm);
    }
    .type {
      display: flex;
      align-items: center;
      gap: var(--space-2);
      font-size: var(--fs-sm);
      cursor: pointer;
    }
    .type-name {
      min-width: 110px;
    }
    .warn {
      color: var(--warn-fg, var(--text));
    }
  `,
})
export class BacklogPanelComponent implements OnInit {
  private http = inject(HttpClient);
  private destroyRef = inject(DestroyRef);

  readonly scopes: Scope[] = ["imports", "all"];
  readonly status = signal<BacklogStatus | null>(null);
  readonly failed = signal(false);
  readonly pending = signal<Scope | null>(null);
  readonly preview = signal<number | null>(null);
  readonly busy = signal(false);
  readonly saving = signal(false);
  readonly saveError = signal<string | null>(null);

  private settings = inject(SettingsService);

  ngOnInit(): void {
    timer(0, 10_000)
      .pipe(
        switchMap(() => this.fetch()),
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

  count(s: BacklogStatus, type: string) {
    return s.byType?.find((c) => c.type === type);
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

    this.saving.set(true);
    this.saveError.set(null);
    this.settings
      .apply({ set: { "metadata_backlog.types": types } })
      .pipe(switchMap(() => this.fetch()))
      .subscribe({
        next: (fresh) => {
          this.saving.set(false);
          this.show(fresh);
        },
        error: (e: unknown) => {
          this.saving.set(false);
          this.saveError.set(
            e instanceof HttpErrorResponse
              ? ((e.error as { error?: string } | null)?.error ?? e.message)
              : String(e),
          );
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

  ask(scope: Scope): void {
    this.pending.set(scope);
    this.preview.set(null);
    this.http
      .post<{ count: number }>("/api/metadata/backlog/enqueue", {
        scope,
        preview: true,
      })
      .subscribe({
        next: (r) => this.preview.set(r.count),
        error: () => this.pending.set(null),
      });
  }

  run(scope: Scope): void {
    this.busy.set(true);
    this.http
      .post("/api/metadata/backlog/enqueue", { scope, preview: false })
      .subscribe({
        next: () => {
          this.busy.set(false);
          this.pending.set(null);
          this.status.update((s) => (s ? { ...s, enqueuing: true } : s));
        },
        error: () => this.busy.set(false),
      });
  }
}
