import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  input,
  output,
} from "@angular/core";
import { toSignal } from "@angular/core/rxjs-interop";
import { catchError, map, of } from "rxjs";
import { AppModule } from "../app.module";
import { TorrentSourcesGQL } from "../graphql/generated";

/** A torrent source as the database knows it. */
export interface SourceOption {
  key: string;
  name: string;
}

/** Label for a source: "Name (key)", or just the key when they match. */
export function sourceLabel(s: SourceOption): string {
  return s.name && s.name.toLowerCase() !== s.key.toLowerCase()
    ? `${s.name} (${s.key})`
    : s.key;
}

/**
 * Sources a row may pick: every known source not used by another row, plus
 * the row's own current value. A value the database no longer has stays
 * listed (flagged) so an old rule is never silently changed.
 */
export function sourceChoices(
  all: SourceOption[],
  rows: { source: string }[],
  index: number,
): (SourceOption & { missing?: boolean })[] {
  const own = rows[index]?.source ?? "";
  const taken = new Set(
    rows.filter((_, j) => j !== index).map((r) => r.source),
  );
  const out: (SourceOption & { missing?: boolean })[] = all.filter(
    (s) => s.key !== "default" && !taken.has(s.key),
  );
  if (own && own !== "default" && !all.some((s) => s.key === own)) {
    out.unshift({ key: own, name: own, missing: true });
  }
  return out;
}

/** One db_trim.sources entry, as the settings API returns it. */
export interface TrimRule {
  source: string;
  max_age_days: number;
  min_seeds: number;
  ignore_no_seed_data: boolean;
}

/**
 * Editor for db_trim.sources: one row per torrent source. A torrent is removed
 * only when it is older than "max age" AND has fewer seeders than "min seeds";
 * -1 switches a threshold off. The "default" row covers unlisted sources.
 */
@Component({
  selector: "app-trim-rules",
  imports: [AppModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <ng-container *transloco="let t">
      <div class="rules" role="table">
        <div class="row head" role="row">
          <span role="columnheader">{{ t("settings.trim.source") }}</span>
          <span role="columnheader">{{ t("settings.trim.max_age") }}</span>
          <span role="columnheader">{{ t("settings.trim.min_seeds") }}</span>
          <span role="columnheader">{{ t("settings.trim.no_seed_data") }}</span>
          <span></span>
        </div>
        @for (r of rows(); track $index; let i = $index) {
          <div class="row" role="row">
            @if (r.source === "default") {
              <input class="txt" value="default" disabled />
            } @else {
              <select
                class="txt"
                [disabled]="disabled()"
                [attr.aria-label]="t('settings.trim.source')"
                (change)="patch(i, { source: $any($event.target).value })"
              >
                <option value="" disabled [selected]="!r.source">
                  {{ t("settings.trim.choose_source") }}
                </option>
                @for (s of choices(i); track s.key) {
                  <option [value]="s.key" [selected]="s.key === r.source">
                    {{
                      s.missing
                        ? t("settings.trim.not_in_db", { key: s.key })
                        : label(s)
                    }}
                  </option>
                }
              </select>
            }
            <input
              class="num"
              type="number"
              min="-1"
              [value]="r.max_age_days"
              [disabled]="disabled()"
              [attr.aria-label]="t('settings.trim.max_age')"
              (input)="patch(i, { max_age_days: num($event) })"
            />
            <input
              class="num"
              type="number"
              min="-1"
              [value]="r.min_seeds"
              [disabled]="disabled()"
              [attr.aria-label]="t('settings.trim.min_seeds')"
              (input)="patch(i, { min_seeds: num($event) })"
            />
            <mat-checkbox
              [checked]="r.ignore_no_seed_data"
              [disabled]="disabled()"
              [attr.aria-label]="t('settings.trim.no_seed_data')"
              (change)="patch(i, { ignore_no_seed_data: $event.checked })"
            />
            @if (r.source !== "default") {
              <button
                mat-icon-button
                type="button"
                [disabled]="disabled()"
                (click)="remove(i)"
                [attr.aria-label]="t('settings.trim.remove')"
              >
                <mat-icon>delete</mat-icon>
              </button>
            } @else {
              <span></span>
            }
          </div>
        }
      </div>
      <p class="hint">{{ t("settings.trim.hint") }}</p>
      <button
        mat-stroked-button
        type="button"
        [disabled]="disabled() || (sourcesLoaded() && !freeSources())"
        (click)="add()"
      >
        <mat-icon>add</mat-icon>{{ t("settings.trim.add") }}
      </button>
      @if (sourcesLoaded() && !freeSources()) {
        <span class="hint inline">{{ t("settings.trim.all_have_rules") }}</span>
      }
    </ng-container>
  `,
  styles: `
    .rules {
      display: flex;
      flex-direction: column;
      gap: 4px;
      overflow-x: auto;
      overflow-y: hidden;
      padding: 2px 0;
    }
    .row {
      display: grid;
      grid-template-columns: minmax(140px, 1fr) 100px 100px 120px 40px;
      align-items: center;
      gap: 8px;
      min-width: 520px;
    }
    .head {
      font-size: 12px;
      opacity: 0.7;
    }
    input,
    select {
      box-sizing: border-box;
      height: 34px;
      padding: 0 8px;
      border-radius: 6px;
      border: 1px solid var(--mat-sys-outline-variant);
      background: transparent;
      color: inherit;
      font: inherit;
      width: 100%;
    }
    select option {
      background: var(--surface, #fff);
      color: var(--text, inherit);
    }
    .hint.inline {
      margin-left: 8px;
    }
    input:focus,
    select:focus {
      outline: 2px solid var(--accent);
      outline-offset: -1px;
    }
    .hint {
      font-size: 12px;
      opacity: 0.7;
      margin: 8px 0;
    }
  `,
})
export class TrimRulesComponent {
  value = input<unknown>();
  disabled = input(false);
  valueChange = output<TrimRule[]>();

  rows = computed<TrimRule[]>(() =>
    Array.isArray(this.value()) ? (this.value() as TrimRule[]) : [],
  );

  /** Sources in the database; null until loaded (or if loading failed). */
  private sources = toSignal(
    inject(TorrentSourcesGQL)
      .fetch({ fetchPolicy: "network-only" })
      .pipe(
        map((r) => r.data?.torrent.listSources.sources ?? []),
        catchError(() => of(null)),
      ),
    { initialValue: null },
  );

  sourcesLoaded = computed(() => this.sources() !== null);

  /** Sources with no rule yet. */
  freeSources = computed(() => {
    const used = new Set(this.rows().map((r) => r.source));
    return (this.sources() ?? []).filter((s) => !used.has(s.key)).length;
  });

  choices(i: number) {
    return sourceChoices(this.sources() ?? [], this.rows(), i);
  }

  label(s: SourceOption): string {
    return sourceLabel(s);
  }

  num(e: Event): number {
    const n = parseInt((e.target as HTMLInputElement).value, 10);
    return isNaN(n) ? -1 : Math.max(-1, n);
  }

  patch(i: number, change: Partial<TrimRule>): void {
    this.valueChange.emit(
      this.rows().map((r, j) => (j === i ? { ...r, ...change } : r)),
    );
  }

  add(): void {
    const used = new Set(this.rows().map((r) => r.source));
    const next = (this.sources() ?? []).find(
      (s) => s.key !== "default" && !used.has(s.key),
    );
    this.valueChange.emit([
      ...this.rows(),
      {
        source: next?.key ?? "",
        max_age_days: 90,
        min_seeds: 1,
        ignore_no_seed_data: true,
      },
    ]);
  }

  remove(i: number): void {
    this.valueChange.emit(this.rows().filter((_, j) => j !== i));
  }
}
