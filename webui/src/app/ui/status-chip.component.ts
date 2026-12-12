import {
  ChangeDetectionStrategy,
  Component,
  booleanAttribute,
  input,
} from "@angular/core";

export type Tone = "ok" | "warn" | "danger" | "info" | "neutral" | "violet";

/** A small coloured status label: <app-status-chip tone="ok" dot>Running</app-status-chip> */
@Component({
  selector: "app-status-chip",
  changeDetection: ChangeDetectionStrategy.OnPush,
  // No whitespace between the badge, its dot and the content.
  // prettier-ignore
  template: `<span class="bm-badge bm-badge-{{ tone() }}"
    >@if (dot()) {
      <span class="bm-dot bm-dot-{{ tone() }}"></span>
    }<ng-content
  /></span>`,
  styles: `
    :host {
      display: inline-flex;
    }
  `,
})
export class StatusChipComponent {
  readonly tone = input<Tone>("neutral");
  readonly dot = input(false, { transform: booleanAttribute });
}
