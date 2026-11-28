import { COMMA, ENTER } from "@angular/cdk/keycodes";
import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  input,
  output,
  signal,
} from "@angular/core";
import { TranslocoService } from "@jsverse/transloco";
import { MatChipInputEvent } from "@angular/material/chips";
import { MatSlideToggleModule } from "@angular/material/slide-toggle";
import { AppModule } from "../app.module";
import { describeDuration, parseGoDuration } from "./go-duration";
import { clearSecret, SettingField } from "./settings.service";

/** Workers a user can switch on or off, in display order. */
export const knownWorkers = [
  "http_server",
  "queue_server",
  "dht_crawler",
  "prowlarr_crawler",
  "rssfeed_poller",
  "db_trim",
];

/** Translation key for a field's label: settings.fields.<path with dots as _>. */
export const labelKey = (path: string) =>
  "settings.fields." + path.replace(/\./g, "__");

export function translateOr(
  transloco: TranslocoService,
  key: string,
  fallback: string,
): string {
  const v = transloco.translate(key);
  return v === key ? fallback : v;
}

/**
 * One setting: the right control for its type, its description, where the
 * value comes from, and Reset. Emits the new value; the page saves it.
 */
@Component({
  selector: "app-setting-field",
  imports: [AppModule, MatSlideToggleModule],
  templateUrl: "./setting-field.component.html",
  styleUrl: "./setting-field.component.scss",
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SettingFieldComponent {
  field = input.required<SettingField>();
  /** Current draft value (the saved value until edited). */
  value = input<unknown>();
  error = input<string | undefined>();
  dirty = input(false);

  valueChange = output<unknown>();
  reset = output<void>();

  private transloco = inject(TranslocoService);

  readonly separatorKeys = [ENTER, COMMA];
  readonly knownWorkers = knownWorkers;

  /** Translated label, or the raw path for settings added later. */
  label(path: string): string {
    return translateOr(this.transloco, labelKey(path), path);
  }

  /** Label of a choice: settings.options.<path with dots as _>.<value>, or the value. */
  optionLabel(path: string, value: string): string {
    return translateOr(
      this.transloco,
      "settings.options." + path.replace(/\./g, "__") + "." + value,
      value,
    );
  }

  workerLabel(key: string): string {
    return translateOr(this.transloco, "settings.workers." + key, key);
  }

  /** Secret: the user chose to type a replacement. */
  replacing = signal(false);

  durationText = computed(() => {
    const v = this.value();
    return typeof v === "string" ? v : "";
  });
  durationMs = computed(() => parseGoDuration(this.durationText()));
  durationHuman = computed(() => {
    const ms = this.durationMs();
    return ms === null ? null : describeDuration(ms);
  });

  list = computed(() =>
    Array.isArray(this.value()) ? (this.value() as string[]) : [],
  );

  workerOptions = computed(() => {
    const extra = this.list().filter((w) => !knownWorkers.includes(w));
    return [...knownWorkers, ...extra];
  });

  isClearing = computed(() => {
    const v = this.value() as { clear?: boolean } | undefined;
    return !!v && typeof v === "object" && v.clear === true;
  });

  emitNumber(text: string): void {
    const n = Number(text);
    this.valueChange.emit(text.trim() === "" || isNaN(n) ? text : n);
  }

  addChip(event: MatChipInputEvent): void {
    const v = event.value.trim();
    if (v && !this.list().includes(v)) {
      this.valueChange.emit([...this.list(), v]);
    }
    event.chipInput.clear();
  }

  removeChip(v: string): void {
    this.valueChange.emit(this.list().filter((x) => x !== v));
  }

  toggleWorker(w: string, on: boolean): void {
    const rest = this.list().filter((x) => x !== w);
    this.valueChange.emit(on ? [...rest, w] : rest);
  }

  startReplace(): void {
    this.replacing.set(true);
    this.valueChange.emit("");
  }

  cancelReplace(): void {
    this.replacing.set(false);
    this.valueChange.emit(undefined);
  }

  clearStored(): void {
    this.replacing.set(false);
    this.valueChange.emit(clearSecret);
  }
}
