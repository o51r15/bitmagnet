import {
  ChangeDetectionStrategy,
  Component,
  booleanAttribute,
  input,
} from "@angular/core";

/**
 * A card with an optional header (icon, title, subtitle, actions).
 * Header actions: put them in an element marked `card-actions`.
 * `flush` removes the body padding, for tables and lists that run edge to edge.
 */
@Component({
  selector: "app-section-card",
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="bm-card" [class.bm-card-flush]="flush()">
      @if (title()) {
        <header class="bm-card-head">
          @if (icon()) {
            <span class="head-icon bm-tone-{{ tone() }}"
              ><span class="bm-ico">{{ icon() }}</span></span
            >
          }
          <div class="bm-grow">
            <h2 class="bm-card-title">{{ title() }}</h2>
            @if (subtitle()) {
              <div class="bm-card-sub">{{ subtitle() }}</div>
            }
          </div>
          <ng-content select="[card-actions]" />
        </header>
      }
      <ng-content />
    </section>
  `,
  styles: `
    :host {
      display: block;
      min-width: 0;
    }
    .head-icon {
      width: 36px;
      height: 36px;
      flex: none;
      display: grid;
      place-items: center;
      border-radius: var(--radius);
      border: 1px solid;
    }
  `,
})
export class SectionCardComponent {
  readonly title = input<string>();
  readonly subtitle = input<string>();
  readonly icon = input<string>();
  /** Tone of the icon tile: ok, warn, danger, info, neutral or violet. */
  readonly tone = input<string>("neutral");
  readonly flush = input(false, { transform: booleanAttribute });
}
