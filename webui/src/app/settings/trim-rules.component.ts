import {
  ChangeDetectionStrategy,
  Component,
  computed,
  input,
  output,
} from "@angular/core";
import { AppModule } from "../app.module";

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
            <input
              class="txt"
              [value]="r.source"
              [disabled]="disabled() || r.source === 'default'"
              [attr.aria-label]="t('settings.trim.source')"
              (input)="patch(i, { source: $any($event.target).value.trim() })"
            />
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
        [disabled]="disabled()"
        (click)="add()"
      >
        <mat-icon>add</mat-icon>{{ t("settings.trim.add") }}
      </button>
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
    input {
      box-sizing: border-box;
      height: 34px;
      padding: 0 8px;
      border-radius: 6px;
      border: 1px solid var(--mat-sys-outline-variant, rgba(127, 127, 127, 0.4));
      background: transparent;
      color: inherit;
      font: inherit;
      width: 100%;
    }
    input:focus {
      outline: 2px solid var(--mat-sys-primary, currentColor);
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
    this.valueChange.emit([
      ...this.rows(),
      {
        source: "",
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
