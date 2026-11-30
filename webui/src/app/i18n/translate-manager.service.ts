import { inject, Injectable } from "@angular/core";
import { LangDefinition, TranslocoService } from "@jsverse/transloco";
import { BrowserStorageService } from "../browser-storage/browser-storage.service";

const LOCAL_STORAGE_KEY = "bitmagnet-language";

/**
 * Off until the translations cover this fork's pages (they hold only the
 * upstream strings, about a quarter of the UI). While off, the picker is hidden
 * and the UI is English, whatever the browser language or an earlier choice;
 * the translation files and that stored choice are kept for when it returns.
 */
export const LANGUAGE_PICKER_ENABLED = false;

@Injectable({ providedIn: "root" })
export class TranslateManager {
  transloco = inject(TranslocoService);
  private browserStorage = inject(BrowserStorageService);

  readonly pickerEnabled = LANGUAGE_PICKER_ENABLED;
  availableLanguages = this.transloco.getAvailableLangs() as LangDefinition[];

  constructor() {
    this.transloco.setActiveLang(this.getPreferredLanguage());
  }

  getPreferredLanguage(): string {
    if (!this.pickerEnabled) return "en";
    return this.getStoredLanguage() ?? this.getAutoLanguage();
  }

  getStoredLanguage(): string | undefined {
    const value = this.browserStorage.get(LOCAL_STORAGE_KEY);
    return value && this.transloco.isLang(value) ? value : undefined;
  }

  getAutoLanguage(): string {
    const navLang = navigator?.language?.split("-")?.[0];
    return this.transloco.isLang(navLang) ? navLang : "en";
  }

  setLanguage(lang: string) {
    this.transloco.setActiveLang(lang);
    this.browserStorage.set(LOCAL_STORAGE_KEY, lang);
  }
}
