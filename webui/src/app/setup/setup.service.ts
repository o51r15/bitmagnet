import { HttpClient } from "@angular/common/http";
import { inject, Injectable, signal } from "@angular/core";
import { firstValueFrom, Observable, tap } from "rxjs";

export type StepState = "done" | "skipped" | "todo";
export type SetupStep = "password" | "tmdb" | "mode" | "prowlarr" | "arr";

export const setupSteps: SetupStep[] = [
  "password",
  "tmdb",
  "mode",
  "prowlarr",
  "arr",
];

export interface SetupStatus {
  completed: boolean;
  steps: Record<SetupStep, StepState>;
}

export interface ModeRequest {
  mode: "recent" | "keep";
  maxDatabaseSize: string;
  dhtDays: number;
}

export interface RegisterResult {
  id: number;
  name: string;
  updated: boolean;
  baseUrl: string;
  /** Saved disabled until bitmagnet has searchable torrents; switches on by itself. */
  paused: boolean;
}

const base = "/api/setup";

@Injectable({ providedIn: "root" })
export class SetupService {
  private http = inject(HttpClient);

  readonly status = signal<SetupStatus | null>(null);

  load(): Observable<SetupStatus> {
    return this.http
      .get<SetupStatus>(`${base}/status`)
      .pipe(tap((s) => this.status.set(s)));
  }

  async ensureLoaded(): Promise<SetupStatus> {
    return this.status() ?? firstValueFrom(this.load());
  }

  complete(): Observable<unknown> {
    return this.http.post(`${base}/complete`, {}).pipe(
      tap(() => {
        const s = this.status();
        if (s) this.status.set({ ...s, completed: true });
      }),
    );
  }

  skip(step: SetupStep): Observable<unknown> {
    return this.http.post(`${base}/skip`, { step });
  }

  testTmdb(apiKey: string): Observable<{ ok: boolean; error?: string }> {
    return this.http.post<{ ok: boolean; error?: string }>(
      `${base}/test/tmdb`,
      { apiKey },
    );
  }

  applyMode(
    req: ModeRequest,
  ): Observable<{ restartRequired: string[]; skipped?: string[] }> {
    return this.http.post<{ restartRequired: string[]; skipped?: string[] }>(
      `${base}/mode`,
      req,
    );
  }

  register(bitmagnetUrl: string): Observable<RegisterResult> {
    return this.http.post<RegisterResult>("/api/prowlarr/register", {
      bitmagnetUrl,
    });
  }
}
