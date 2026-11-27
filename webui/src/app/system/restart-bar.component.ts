import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  OnInit,
} from "@angular/core";
import { AppModule } from "../app.module";
import { SettingsService } from "../settings/settings.service";
import { SystemService } from "./system.service";

/** Sticky notice shown on every page while saved settings await a restart. */
@Component({
  selector: "app-restart-bar",
  imports: [AppModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <ng-container *transloco="let t">
      @if (pending().length > 0) {
        <div class="bar" role="status">
          <mat-icon>restart_alt</mat-icon>
          <span class="text">{{
            t("system.restart.pending", { n: pending().length })
          }}</span>
          <button
            mat-flat-button
            (click)="system.restart()"
            [disabled]="system.restartPhase() !== 'idle'"
          >
            {{ t("system.restart.now") }}
          </button>
        </div>
      }
    </ng-container>
  `,
  styles: `
    .bar {
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 8px 16px 8px 20px;
      background: var(--mat-sys-tertiary-container, #ffe0b2);
      color: var(--mat-sys-on-tertiary-container, #000);
    }
    .text {
      flex: 1;
      font-size: 14px;
    }
  `,
})
export class RestartBarComponent implements OnInit {
  private settings = inject(SettingsService);
  system = inject(SystemService);

  pending = computed(() => this.settings.tree()?.restartPending ?? []);

  ngOnInit(): void {
    // Errors (e.g. signed out) just leave the bar hidden.
    this.settings.load().subscribe({ error: () => undefined });
  }
}
