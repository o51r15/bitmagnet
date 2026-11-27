import { HttpErrorResponse } from "@angular/common/http";
import {
  ChangeDetectionStrategy,
  Component,
  inject,
  input,
  OnInit,
  output,
  signal,
} from "@angular/core";
import {
  AbstractControl,
  FormControl,
  FormGroup,
  Validators,
} from "@angular/forms";
import { AppModule } from "../app.module";
import {
  ConnectionInfo,
  ProwlarrService,
  TestResult,
} from "./prowlarr.service";

const requiredValidator = (c: AbstractControl) => Validators.required(c);

/** URL and API key form with Test and Save. Read-only when set by env vars. */
@Component({
  selector: "app-prowlarr-connect",
  imports: [AppModule],
  templateUrl: "./prowlarr-connect.component.html",
  styleUrl: "./prowlarr-connect.component.scss",
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProwlarrConnectComponent implements OnInit {
  private prowlarr = inject(ProwlarrService);

  info = input.required<ConnectionInfo>();
  saved = output<void>();
  cancelled = output<void>();

  form = new FormGroup({
    url: new FormControl("", {
      nonNullable: true,
      validators: [requiredValidator, Validators.pattern(/^https?:\/\/.+/)],
    }),
    apiKey: new FormControl("", { nonNullable: true }),
  });

  busy = signal<"test" | "save" | null>(null);
  result = signal<TestResult | null>(null);

  ngOnInit() {
    const info = this.info();
    // Most arr stacks run Prowlarr on the same host as bitmagnet.
    this.form.controls.url.setValue(
      info.url || `http://${window.location.hostname}:9696`,
    );
    if (!info.hasApiKey) {
      this.form.controls.apiKey.addValidators(requiredValidator);
    }
    if (info.origin === "env") {
      this.form.disable();
    }
  }

  get locked(): boolean {
    return this.info().origin === "env";
  }

  test() {
    this.run("test");
  }

  save() {
    this.run("save");
  }

  private run(kind: "test" | "save") {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const { url, apiKey } = this.form.getRawValue();
    this.busy.set(kind);
    this.result.set(null);
    const call =
      kind === "test"
        ? this.prowlarr.testConnection(url, apiKey)
        : this.prowlarr.saveConnection(url, apiKey);
    call.subscribe({
      next: (res) => {
        this.busy.set(null);
        this.result.set(res);
        if (res.ok && res.url) {
          // Show the corrected address (e.g. URL base added).
          this.form.controls.url.setValue(res.url);
        }
        if (kind === "save" && res.ok) {
          this.saved.emit();
        }
      },
      error: (err: HttpErrorResponse) => {
        this.busy.set(null);
        const body = err.error as Partial<TestResult> | null;
        this.result.set(
          body && typeof body === "object" && "ok" in body
            ? (body as TestResult)
            : {
                ok: false,
                error: body?.error ?? err.message,
                errorCode: "error",
              },
        );
      },
    });
  }
}
