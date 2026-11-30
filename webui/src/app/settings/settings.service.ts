import { HttpClient } from "@angular/common/http";
import { inject, Injectable, signal } from "@angular/core";
import { Observable, tap } from "rxjs";

// "command": workers set by `worker run --keys`, which overrides workers.enabled.
export type FieldSource =
  "default" | "database" | "config.yml" | "env" | "command";

export interface SettingField {
  path: string;
  section: string;
  desc: string;
  type: string;
  enum?: string[];
  ui?: string;
  secret?: boolean;
  hasValue: boolean;
  value?: unknown;
  default?: unknown;
  source: FieldSource;
  locked: boolean;
  envVar: string;
  restartPending?: boolean;
  /** Applies as soon as it is saved (no restart). */
  live?: boolean;
}

export interface SettingsTree {
  fields: SettingField[];
  restartPending: string[];
  yamlKeyCount: number;
}

export interface SettingsChange {
  set?: Record<string, unknown>;
  reset?: string[];
}

export interface FieldError {
  path: string;
  message: string;
}

/** Secret values: "" keeps the stored value, {clear:true} removes it. */
export const clearSecret = { clear: true };

@Injectable({ providedIn: "root" })
export class SettingsService {
  private http = inject(HttpClient);

  /** Last tree loaded; used for the "restart required" bar and Overview. */
  readonly tree = signal<SettingsTree | null>(null);

  load(): Observable<SettingsTree> {
    return this.http
      .get<SettingsTree>("/api/settings")
      .pipe(tap((t) => this.tree.set(t)));
  }

  /**
   * Saves a change. Errors: 422 {error, fields: FieldError[]} for invalid
   * values, 409 when a value is locked by an environment variable.
   */
  apply(change: SettingsChange): Observable<{ restartRequired: string[] }> {
    return this.http.put<{ restartRequired: string[] }>(
      "/api/settings",
      change,
    );
  }

  importYaml(): Observable<{ imported: number }> {
    return this.http.post<{ imported: number }>(
      "/api/settings/import-yaml",
      {},
    );
  }
}
