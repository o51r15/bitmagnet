import { HttpClient } from "@angular/common/http";
import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  inject,
  OnInit,
  signal,
} from "@angular/core";
import { takeUntilDestroyed } from "@angular/core/rxjs-interop";
import { DecimalPipe } from "@angular/common";
import { TranslocoDirective } from "@jsverse/transloco";
import { catchError, of, switchMap, timer } from "rxjs";
import { SectionCardComponent } from "../ui/section-card.component";
import { TimeAgoPipe } from "../pipes/time-ago.pipe";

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
}

type Scope = "imports" | "all";

/**
 * The metadata lookup backlog: how much is waiting, how fast it goes, and the
 * buttons that add torrents to it (backfill of old imports, re-check).
 */
@Component({
  selector: "app-backlog-panel",
  imports: [TranslocoDirective, SectionCardComponent, DecimalPipe, TimeAgoPipe],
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

  ngOnInit(): void {
    timer(0, 10_000)
      .pipe(
        switchMap(() =>
          this.http
            .get<BacklogStatus>("/api/metadata/backlog")
            .pipe(catchError(() => of(null))),
        ),
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe((s) => {
        this.failed.set(s === null);
        if (s) this.status.set(s);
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
