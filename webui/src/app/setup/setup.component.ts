import { Clipboard } from "@angular/cdk/clipboard";
import { HttpErrorResponse } from "@angular/common/http";
import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  OnInit,
  signal,
  viewChild,
} from "@angular/core";
import {
  AbstractControl,
  FormControl,
  FormGroup,
  ValidationErrors,
  Validators,
} from "@angular/forms";
import { MatRadioModule } from "@angular/material/radio";
import { MatSlideToggleModule } from "@angular/material/slide-toggle";
import { MatStepper, MatStepperModule } from "@angular/material/stepper";
import { Router } from "@angular/router";
import { firstValueFrom } from "rxjs";
import { AppModule } from "../app.module";
import { AuthService } from "../auth/auth.service";
import { DocumentTitleComponent } from "../layout/document-title.component";
import { ProwlarrComponent } from "../prowlarr/prowlarr.component";
import { SettingsService } from "../settings/settings.service";
import { UI } from "../ui";
import {
  ModeRequest,
  RegisterResult,
  SetupService,
  SetupStep,
  setupSteps,
} from "./setup.service";

const requiredValidator = (c: AbstractControl) => Validators.required(c);
const matchValidator = (g: AbstractControl): ValidationErrors | null =>
  g.get("password")?.value === g.get("confirm")?.value
    ? null
    : { mismatch: true };

function errorText(e: unknown): string {
  if (e instanceof HttpErrorResponse) {
    const body = e.error as { error?: string } | null;
    return body?.error ?? e.message;
  }
  return String(e);
}

/** First-run wizard: login, TMDB, storage mode, Prowlarr, add to Prowlarr. */
@Component({
  selector: "app-setup",
  imports: [
    AppModule,
    ...UI,
    MatStepperModule,
    MatRadioModule,
    MatSlideToggleModule,
    DocumentTitleComponent,
    ProwlarrComponent,
  ],
  templateUrl: "./setup.component.html",
  styleUrl: "./setup.component.scss",
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SetupComponent implements OnInit {
  setup = inject(SetupService);
  auth = inject(AuthService);
  private settings = inject(SettingsService);
  private router = inject(Router);
  private clipboard = inject(Clipboard);

  stepper = viewChild<MatStepper>("stepper");
  steps = setupSteps;

  busy = signal(false);
  error = signal<string | null>(null);

  // 1. login
  loginForm = new FormGroup(
    {
      username: new FormControl("admin", {
        nonNullable: true,
        validators: [requiredValidator],
      }),
      password: new FormControl("", {
        nonNullable: true,
        validators: [requiredValidator, Validators.minLength(8)],
      }),
      confirm: new FormControl("", {
        nonNullable: true,
        validators: [requiredValidator],
      }),
      lanBypass: new FormControl(false, { nonNullable: true }),
    },
    { validators: [matchValidator] },
  );
  passwordSet = computed(() => !!this.auth.status()?.passwordSet);

  // 2. TMDB
  tmdbKey = new FormControl("", { nonNullable: true });
  tmdbTest = signal<{ ok: boolean; error?: string } | null>(null);
  tmdbSaved = signal(false);

  // 3. storage mode
  modeForm = new FormGroup({
    mode: new FormControl<"recent" | "keep">("recent", { nonNullable: true }),
    maxDatabaseSize: new FormControl("100GB", { nonNullable: true }),
    dhtDays: new FormControl(90, { nonNullable: true }),
  });
  modeSaved = signal<{ skipped?: string[] } | null>(null);

  // 5. add to Prowlarr
  bitmagnetUrl = new FormControl(location.origin, { nonNullable: true });
  registered = signal<RegisterResult | null>(null);
  registerError = signal<{ code: string; message: string } | null>(null);
  apiKey = signal<string | null>(null);
  copied = signal<string | null>(null);
  torznabUrl = computed(() => location.origin + "/torznab");

  ngOnInit(): void {
    this.setup.load().subscribe({ error: () => undefined });
    this.auth.refresh().subscribe({ error: () => undefined });
  }

  private next(): void {
    this.error.set(null);
    this.stepper()?.next();
  }

  async skip(step: SetupStep): Promise<void> {
    try {
      await firstValueFrom(this.setup.skip(step));
    } catch {
      // skipping is best-effort
    }
    this.next();
  }

  private async run(fn: () => Promise<void>): Promise<void> {
    this.busy.set(true);
    this.error.set(null);
    try {
      await fn();
    } catch (e: unknown) {
      this.error.set(errorText(e));
    } finally {
      this.busy.set(false);
    }
  }

  async saveLogin(): Promise<void> {
    if (this.passwordSet()) {
      this.next();
      return;
    }
    if (this.loginForm.invalid) {
      return;
    }
    const v = this.loginForm.getRawValue();
    await this.run(async () => {
      await firstValueFrom(
        this.auth.setPassword({
          username: v.username.trim(),
          newPassword: v.password,
        }),
      );
      if (v.lanBypass) {
        await firstValueFrom(
          this.settings.apply({ set: { "auth.local_network_bypass": true } }),
        );
      }
      await firstValueFrom(this.auth.refresh());
      this.loginForm.controls.password.reset("");
      this.loginForm.controls.confirm.reset("");
      this.next();
    });
  }

  async testTmdb(): Promise<void> {
    await this.run(async () => {
      this.tmdbTest.set(
        await firstValueFrom(this.setup.testTmdb(this.tmdbKey.value)),
      );
    });
  }

  async saveTmdb(): Promise<void> {
    await this.run(async () => {
      await firstValueFrom(
        this.settings.apply({ set: { "tmdb.api_key": this.tmdbKey.value } }),
      );
      this.tmdbSaved.set(true);
      this.next();
    });
  }

  async saveMode(): Promise<void> {
    const v = this.modeForm.getRawValue();
    const req: ModeRequest = {
      mode: v.mode,
      maxDatabaseSize: v.maxDatabaseSize,
      dhtDays: Number(v.dhtDays),
    };
    await this.run(async () => {
      this.modeSaved.set(await firstValueFrom(this.setup.applyMode(req)));
      this.next();
    });
  }

  async register(): Promise<void> {
    this.registerError.set(null);
    await this.run(async () => {
      try {
        this.registered.set(
          await firstValueFrom(this.setup.register(this.bitmagnetUrl.value)),
        );
      } catch (e: unknown) {
        const body =
          e instanceof HttpErrorResponse
            ? (e.error as { error?: string; errorCode?: string } | null)
            : null;
        this.registerError.set({
          code: body?.errorCode ?? "error",
          message: body?.error ?? errorText(e),
        });
      }
    });
  }

  async loadKey(): Promise<void> {
    if (!this.apiKey()) {
      try {
        this.apiKey.set((await firstValueFrom(this.auth.apiKey())).apiKey);
      } catch {
        // shown as unavailable
      }
    }
  }

  async copy(what: "url" | "key"): Promise<void> {
    if (what === "key") {
      await this.loadKey();
    }
    const text = what === "url" ? this.torznabUrl() : (this.apiKey() ?? "");
    if (this.clipboard.copy(text)) {
      this.copied.set(what);
      setTimeout(() => this.copied.set(null), 2000);
    }
  }

  async refreshChecklist(): Promise<void> {
    await firstValueFrom(this.setup.load()).catch(() => undefined);
  }

  async finish(): Promise<void> {
    await this.run(async () => {
      await firstValueFrom(this.setup.complete());
      await this.router.navigate(["/overview"]);
      window.scrollTo({ top: 0 });
    });
  }
}
