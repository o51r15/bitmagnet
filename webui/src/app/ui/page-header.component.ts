import { ChangeDetectionStrategy, Component, input } from "@angular/core";

/**
 * Page title, optional one-line description, and actions on the right.
 * Put buttons inside the element: <app-page-header title="…"><button…/></app-page-header>
 */
@Component({
  selector: "app-page-header",
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="bm-page-head">
      <div class="bm-grow">
        <h1 class="bm-page-title">{{ title() }}</h1>
        @if (subtitle()) {
          <p class="bm-page-sub">{{ subtitle() }}</p>
        }
      </div>
      <div class="actions"><ng-content /></div>
    </div>
  `,
  styles: `
    :host {
      display: block;
    }
    .actions {
      display: flex;
      align-items: center;
      gap: var(--space-2);
      flex-wrap: wrap;
    }
    .actions:empty {
      display: none;
    }
  `,
})
export class PageHeaderComponent {
  readonly title = input.required<string>();
  readonly subtitle = input<string>();
}
