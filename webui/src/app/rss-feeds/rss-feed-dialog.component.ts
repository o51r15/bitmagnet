import { HttpErrorResponse } from "@angular/common/http";
import {
  ChangeDetectionStrategy,
  Component,
  inject,
  signal,
} from "@angular/core";
import {
  AbstractControl,
  FormControl,
  FormGroup,
  ValidationErrors,
  Validators,
} from "@angular/forms";
import { MAT_DIALOG_DATA, MatDialogRef } from "@angular/material/dialog";
import { MatSlideToggleModule } from "@angular/material/slide-toggle";
import { firstValueFrom } from "rxjs";
import { AppModule } from "../app.module";
import { parseGoDuration } from "../settings/go-duration";
import { SettingsService } from "../settings/settings.service";

/** One entry of the rss.feeds setting, as the settings API returns it. */
export interface FeedSetting {
  name: string;
  url: string;
  enabled: boolean;
  interval: string;
}

export interface FeedDialogData {
  /** The feed being edited, or undefined to add one. */
  feed?: FeedSetting;
  /** Every configured feed (the whole slice is saved at once). */
  all: FeedSetting[];
}

const requiredValidator = (c: AbstractControl) => Validators.required(c);

const durationValidator = (c: AbstractControl): ValidationErrors | null => {
  const v = String(c.value ?? "").trim();
  if (v === "" || v === "0") {
    return null;
  }
  return parseGoDuration(v) === null ? { duration: true } : null;
};

/** Add or edit one RSS/Torznab feed. Saves the whole rss.feeds list. */
@Component({
  selector: "app-rss-feed-dialog",
  imports: [AppModule, MatSlideToggleModule],
  templateUrl: "./rss-feed-dialog.component.html",
  styles: `
    .feed-form {
      display: flex;
      flex-direction: column;
      gap: 8px;
      min-width: min(460px, 80vw);
      padding-top: 8px !important;
    }
    .restart-note {
      font-size: 12px;
      opacity: 0.7;
      margin: 8px 0 0;
    }
    .error {
      color: var(--danger-fg);
      margin: 0;
    }
    .delete {
      color: var(--danger-fg);
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class RssFeedDialogComponent {
  private settings = inject(SettingsService);
  private ref = inject(MatDialogRef<RssFeedDialogComponent, boolean>);
  data = inject<FeedDialogData>(MAT_DIALOG_DATA);

  editing = !!this.data.feed;
  saving = signal(false);
  error = signal<string | null>(null);

  form = new FormGroup({
    name: new FormControl(
      { value: this.data.feed?.name ?? "", disabled: this.editing },
      {
        nonNullable: true,
        validators: [
          requiredValidator,
          Validators.pattern(/^[a-z0-9][a-z0-9_-]{0,39}$/i),
          (c: AbstractControl) =>
            !this.editing &&
            this.data.all.some(
              (f) =>
                f.name.toLowerCase() === String(c.value).trim().toLowerCase(),
            )
              ? { taken: true }
              : null,
        ],
      },
    ),
    url: new FormControl(this.data.feed?.url ?? "", {
      nonNullable: true,
      validators: [requiredValidator, Validators.pattern(/^https?:\/\/\S+$/)],
    }),
    enabled: new FormControl(this.data.feed?.enabled ?? true, {
      nonNullable: true,
    }),
    interval: new FormControl(this.data.feed?.interval || "15m", {
      nonNullable: true,
      validators: [durationValidator],
    }),
  });

  async save(): Promise<void> {
    if (this.form.invalid || this.saving()) {
      return;
    }
    const v = this.form.getRawValue();
    const entry: FeedSetting = {
      name: v.name.trim(),
      url: v.url.trim(),
      enabled: v.enabled,
      interval: v.interval.trim() || "15m",
    };
    await this.write((current) => {
      if (this.editing) {
        return current.map((f) => (f.name === entry.name ? entry : f));
      }
      if (
        current.some((f) => f.name.toLowerCase() === entry.name.toLowerCase())
      ) {
        throw new Error(
          `A feed named "${entry.name}" was added elsewhere meanwhile.`,
        );
      }
      return [...current, entry];
    });
  }

  async remove(): Promise<void> {
    if (!this.data.feed || this.saving()) {
      return;
    }
    const name = this.data.feed.name;
    await this.write((current) => current.filter((f) => f.name !== name));
  }

  /**
   * The setting is one list, so a save replaces it whole. Apply this dialog's
   * one change to the list as it is now, not as it was when the page loaded:
   * otherwise an old tab (or a page left open) puts back an old list and drops
   * feeds added since.
   */
  private async write(
    change: (current: FeedSetting[]) => FeedSetting[],
  ): Promise<void> {
    this.saving.set(true);
    this.error.set(null);
    try {
      const tree = await firstValueFrom(this.settings.load());
      const f = tree.fields.find((x) => x.path === "rss.feeds");
      const current = (f?.value as FeedSetting[] | undefined) ?? [];
      await firstValueFrom(
        this.settings.apply({ set: { "rss.feeds": change(current) } }),
      );
      await firstValueFrom(this.settings.load());
      this.ref.close(true);
    } catch (e: unknown) {
      this.error.set(
        e instanceof HttpErrorResponse
          ? ((e.error as { error?: string } | null)?.error ?? e.message)
          : e instanceof Error
            ? e.message
            : String(e),
      );
    } finally {
      this.saving.set(false);
    }
  }
}
