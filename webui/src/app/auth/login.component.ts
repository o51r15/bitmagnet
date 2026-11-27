import { HttpErrorResponse } from "@angular/common/http";
import {
  ChangeDetectionStrategy,
  Component,
  inject,
  input,
  signal,
} from "@angular/core";
import {
  AbstractControl,
  FormControl,
  FormGroup,
  Validators,
} from "@angular/forms";
import { Router } from "@angular/router";
import { firstValueFrom } from "rxjs";
import { AppModule } from "../app.module";
import { AuthService } from "./auth.service";

const requiredValidator = (c: AbstractControl) => Validators.required(c);

/** Only same-app paths: never let ?return= send the user to another site. */
export function safeReturnUrl(value: string | undefined | null): string {
  if (!value || !value.startsWith("/") || value.startsWith("//")) {
    return "/";
  }
  if (value.startsWith("/login")) {
    return "/";
  }
  return value;
}

@Component({
  selector: "app-login",
  imports: [AppModule],
  templateUrl: "./login.component.html",
  styleUrl: "./login.component.scss",
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LoginComponent {
  private auth = inject(AuthService);
  private router = inject(Router);

  /** Bound from the ?return= query parameter. */
  return = input<string>();

  form = new FormGroup({
    username: new FormControl(this.auth.status()?.username ?? "admin", {
      nonNullable: true,
      validators: [requiredValidator],
    }),
    password: new FormControl("", {
      nonNullable: true,
      validators: [requiredValidator],
    }),
  });

  busy = signal(false);
  error = signal<"invalid" | "rate_limited" | "unavailable" | null>(null);
  hide = signal(true);

  async submit(): Promise<void> {
    if (this.form.invalid || this.busy()) {
      return;
    }
    this.busy.set(true);
    this.error.set(null);
    const { username, password } = this.form.getRawValue();
    try {
      await firstValueFrom(this.auth.login(username, password));
      await firstValueFrom(this.auth.refresh());
      await this.router.navigateByUrl(safeReturnUrl(this.return()));
    } catch (e: unknown) {
      const status = e instanceof HttpErrorResponse ? e.status : 0;
      this.error.set(
        status === 401
          ? "invalid"
          : status === 429
            ? "rate_limited"
            : "unavailable",
      );
      this.form.controls.password.reset("");
    } finally {
      this.busy.set(false);
    }
  }
}
