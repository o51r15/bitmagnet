import { ChangeDetectionStrategy, Component, input } from "@angular/core";

export type StateKind = "empty" | "loading" | "error";

/**
 * Empty, loading and error states, so every page says the same thing the
 * same way. Optional actions go inside the element.
 */
@Component({
  selector: "app-state",
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (kind() === "loading") {
      <div class="bm-stack loading" role="status" aria-live="polite">
        <span class="bm-skeleton" style="width: 60%"></span>
        <span class="bm-skeleton" style="width: 42%"></span>
        <span class="bm-skeleton" style="width: 52%"></span>
        @if (title()) {
          <span class="sr-only">{{ title() }}</span>
        }
      </div>
    } @else {
      <div
        class="bm-empty"
        [class.error]="kind() === 'error'"
        [attr.role]="kind() === 'error' ? 'alert' : null"
      >
        <span class="bm-empty-mark"
          ><span class="bm-ico">{{
            icon() ?? (kind() === "error" ? "error" : "inbox")
          }}</span></span
        >
        @if (title()) {
          <span class="bm-empty-title">{{ title() }}</span>
        }
        @if (message()) {
          <span class="message">{{ message() }}</span>
        }
        <div class="actions"><ng-content /></div>
      </div>
    }
  `,
  styles: `
    :host {
      display: block;
    }
    .loading {
      gap: var(--space-2);
      padding: var(--space-4) 0;
    }
    .error .bm-empty-mark {
      background: var(--danger-bg);
      color: var(--danger-fg);
    }
    .message {
      max-width: 52ch;
    }
    .actions {
      display: flex;
      gap: var(--space-2);
      margin-top: var(--space-2);
    }
    .actions:empty {
      display: none;
    }
    .sr-only {
      position: absolute;
      width: 1px;
      height: 1px;
      overflow: hidden;
      clip: rect(0 0 0 0);
    }
  `,
})
export class StateComponent {
  readonly kind = input<StateKind>("empty");
  readonly icon = input<string>();
  readonly title = input<string>();
  readonly message = input<string>();
}
