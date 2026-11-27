import { ChangeDetectionStrategy, Component, inject } from "@angular/core";
import { AppModule } from "../app.module";
import { SystemService } from "./system.service";

/** Full-screen overlay shown while bitmagnet restarts after a settings change. */
@Component({
  selector: "app-restart-overlay",
  imports: [AppModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <ng-container *transloco="let t">
      @if (system.restartPhase(); as phase) {
        @if (phase !== "idle") {
          <div class="overlay" role="alertdialog" aria-live="assertive">
            <div class="box">
              @if (phase === "failed") {
                <mat-icon class="big">error</mat-icon>
                <h2>{{ t("system.restart.failed_title") }}</h2>
                <p>{{ t("system.restart.failed_body") }}</p>
                <button mat-flat-button (click)="system.dismissRestart()">
                  {{ t("system.restart.close") }}
                </button>
              } @else {
                <mat-spinner diameter="48" />
                <h2>{{ t("system.restart.title") }}</h2>
                <p>{{ t("system.restart." + phase) }}</p>
              }
            </div>
          </div>
        }
      }
    </ng-container>
  `,
  styles: `
    .overlay {
      position: fixed;
      inset: 0;
      z-index: 1000;
      display: flex;
      align-items: center;
      justify-content: center;
      background: rgba(0, 0, 0, 0.6);
      backdrop-filter: blur(2px);
    }
    .box {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 8px;
      max-width: 360px;
      padding: 32px;
      border-radius: 16px;
      text-align: center;
      background: var(--mat-sys-surface-container-high, #222);
      color: var(--mat-sys-on-surface, #fff);
    }
    h2 {
      margin: 8px 0 0;
    }
    p {
      margin: 0 0 8px;
      opacity: 0.8;
    }
    .big {
      width: 48px;
      height: 48px;
      font-size: 48px;
      color: var(--mat-sys-error, #f44336);
    }
  `,
})
export class RestartOverlayComponent {
  system = inject(SystemService);
}
