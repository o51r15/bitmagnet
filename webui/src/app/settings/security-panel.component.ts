import { Clipboard } from "@angular/cdk/clipboard";
import { HttpErrorResponse } from "@angular/common/http";
import {
  ChangeDetectionStrategy,
  Component,
  computed,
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
import { firstValueFrom } from "rxjs";
import { AppModule } from "../app.module";
import { AuthService } from "../auth/auth.service";

const minLen = 8;
const requiredValidator = (c: AbstractControl) => Validators.required(c);
const matchValidator = (g: AbstractControl): ValidationErrors | null =>
  g.get("newPassword")?.value === g.get("confirm")?.value
    ? null
    : { mismatch: true };

/** Password (set or change) and the API key for Prowlarr, Sonarr and Radarr. */
@Component({
  selector: "app-security-panel",
  imports: [AppModule],
  templateUrl: "./security-panel.component.html",
  styleUrl: "./security-panel.component.scss",
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SecurityPanelComponent {
  auth = inject(AuthService);
  private clipboard = inject(Clipboard);

  passwordSet = computed(() => !!this.auth.status()?.passwordSet);
  /** AUTH_METHOD=none: login is off, a new password can be set without the old one. */
  authOff = computed(() => this.auth.status()?.method === "none");

  form = new FormGroup(
    {
      username: new FormControl(this.auth.status()?.username ?? "admin", {
        nonNullable: true,
      }),
      currentPassword: new FormControl("", { nonNullable: true }),
      newPassword: new FormControl("", {
        nonNullable: true,
        validators: [requiredValidator, Validators.minLength(minLen)],
      }),
      confirm: new FormControl("", {
        nonNullable: true,
        validators: [requiredValidator],
      }),
    },
    { validators: [matchValidator] },
  );

  saving = signal(false);
  saved = signal(false);
  error = signal<string | null>(null);

  apiKey = signal<string | null>(null);
  keyVisible = signal(false);
  confirmRegenerate = signal(false);
  copied = signal(false);

  needsCurrent = computed(() => this.passwordSet() && !this.authOff());

  async savePassword(): Promise<void> {
    if (this.form.invalid || this.saving()) {
      return;
    }
    const v = this.form.getRawValue();
    if (this.needsCurrent() && !v.currentPassword) {
      this.error.set("current");
      return;
    }
    this.saving.set(true);
    this.error.set(null);
    this.saved.set(false);
    try {
      await firstValueFrom(
        this.auth.setPassword({
          username: v.username.trim() || undefined,
          currentPassword: v.currentPassword || undefined,
          newPassword: v.newPassword,
        }),
      );
      await firstValueFrom(this.auth.refresh());
      this.form.reset({
        username: this.auth.status()?.username ?? v.username,
        currentPassword: "",
        newPassword: "",
        confirm: "",
      });
      this.saved.set(true);
    } catch (e: unknown) {
      this.error.set(
        e instanceof HttpErrorResponse
          ? ((e.error as { error?: string } | null)?.error ?? e.message)
          : String(e),
      );
    } finally {
      this.saving.set(false);
    }
  }

  async showKey(): Promise<void> {
    if (!this.apiKey()) {
      try {
        this.apiKey.set((await firstValueFrom(this.auth.apiKey())).apiKey);
      } catch {
        return;
      }
    }
    this.keyVisible.set(!this.keyVisible());
  }

  async regenerate(): Promise<void> {
    if (!this.confirmRegenerate()) {
      this.confirmRegenerate.set(true);
      return;
    }
    this.confirmRegenerate.set(false);
    try {
      this.apiKey.set(
        (await firstValueFrom(this.auth.regenerateApiKey())).apiKey,
      );
      this.keyVisible.set(true);
    } catch {
      // the interceptor handles 401; nothing else to do
    }
  }

  async copyKey(): Promise<void> {
    if (!this.apiKey()) {
      try {
        this.apiKey.set((await firstValueFrom(this.auth.apiKey())).apiKey);
      } catch {
        return;
      }
    }
    this.copied.set(this.clipboard.copy(this.apiKey() ?? ""));
    setTimeout(() => this.copied.set(false), 2000);
  }
}
