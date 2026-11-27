import { Injectable, inject, DOCUMENT, signal } from "@angular/core";
import { BehaviorSubject } from "rxjs";
import { BrowserStorageService } from "../browser-storage/browser-storage.service";

/** The two colour schemes the UI ships. */
export type ThemeMode = "dark" | "light";
/** What the user picked: a fixed scheme, or follow the system. */
export type ThemeChoice = ThemeMode | "auto";

export const THEME_STORAGE_KEY = "bitmagnet-theme";

/**
 * Themes saved by older versions map onto the new schemes, so nobody's choice
 * silently resets after the upgrade.
 */
const LEGACY_THEMES: Record<string, ThemeMode> = {
  classic: "light",
  clean: "light",
  neon: "dark",
  tundra: "dark",
};

export function parseStoredTheme(value: string | null): ThemeMode | undefined {
  if (value === "dark" || value === "light") {
    return value;
  }
  return value ? LEGACY_THEMES[value] : undefined;
}

@Injectable({ providedIn: "root" })
export class ThemeManager {
  private document = inject(DOCUMENT);
  private storage = inject(BrowserStorageService);
  private media = this.document.defaultView?.matchMedia?.(
    "(prefers-color-scheme: dark)",
  );

  /** The user's choice ("auto" follows the system). */
  readonly choice = signal<ThemeChoice>("auto");
  /** The scheme actually shown. */
  readonly mode = signal<ThemeMode>("dark");

  private modeSubject = new BehaviorSubject<ThemeMode>("dark");
  /** Emits the scheme shown whenever it changes (charts re-read colours). */
  readonly mode$ = this.modeSubject.asObservable();

  constructor() {
    const raw = this.storage.get(THEME_STORAGE_KEY);
    const stored = parseStoredTheme(raw);
    if (stored && raw !== stored) {
      // Rewrite a legacy key once so the stored value is the new form.
      this.storage.set(THEME_STORAGE_KEY, stored);
    }
    this.choice.set(stored ?? "auto");
    this.apply();
    this.media?.addEventListener("change", () => {
      if (this.choice() === "auto") {
        this.apply();
      }
    });
  }

  setTheme(choice: ThemeChoice): void {
    this.choice.set(choice);
    if (choice === "auto") {
      this.storage.remove(THEME_STORAGE_KEY);
    } else {
      this.storage.set(THEME_STORAGE_KEY, choice);
    }
    this.apply();
  }

  /** Switch to the other scheme and remember it. */
  toggle(): void {
    this.setTheme(this.mode() === "dark" ? "light" : "dark");
  }

  private apply(): void {
    const choice = this.choice();
    const mode: ThemeMode =
      choice === "auto"
        ? this.media?.matches === false
          ? "light"
          : "dark"
        : choice;
    const root = this.document.documentElement;
    root.classList.add("bm");
    root.setAttribute("data-theme", mode);
    this.mode.set(mode);
    this.modeSubject.next(mode);
  }
}
