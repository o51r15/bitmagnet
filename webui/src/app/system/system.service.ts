import { HttpClient, HttpParams } from "@angular/common/http";
import { inject, Injectable, signal } from "@angular/core";
import { firstValueFrom, Observable } from "rxjs";

export interface WorkerInfo {
  key: string;
  enabled: boolean;
  started: boolean;
}

export interface SystemInfo {
  version: string;
  startedAt: string;
  workers: WorkerInfo[] | null;
  workersSource: "default" | "env" | "database" | "config.yml";
  database?: { sizeBytes: number; limitBytes: number; paused: boolean };
  /** Full commit hash of CI builds; empty for local builds. */
  revision?: string;
  /** True when GitHub's main branch is ahead of this build (checked daily). */
  updateAvailable?: boolean;
  latestRevision?: string;
}

export type LogLevel = "debug" | "info" | "warn" | "error";

export interface LogEntry {
  seq: number;
  time: string;
  level: string;
  logger?: string;
  message: string;
  fields?: Record<string, unknown>;
}

export interface LogsResponse {
  entries: LogEntry[];
  cursor: number;
  /** The level the app currently logs at. */
  level?: string;
}

export type RestartPhase = "idle" | "stopping" | "starting" | "slow" | "failed";

const pollMs = 2000;
const slowAfterMs = 60_000;
const giveUpAfterMs = 180_000;

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

/** Process info and the self-restart used after settings change. */
@Injectable({ providedIn: "root" })
export class SystemService {
  private http = inject(HttpClient);

  /** Drives the full-screen "Restarting…" overlay. */
  readonly restartPhase = signal<RestartPhase>("idle");

  info(): Observable<SystemInfo> {
    return this.http.get<SystemInfo>("/api/system/info");
  }

  /** Log entries newer than `since` at or above `level`. */
  logs(since: number, level: LogLevel): Observable<LogsResponse> {
    const params = new HttpParams().set("since", since).set("level", level);
    return this.http.get<LogsResponse>("/api/system/logs", { params });
  }

  /**
   * Asks the server to restart, waits until a *new* process answers (its
   * startedAt changes), then reloads the page so it picks up the new config.
   */
  async restart(): Promise<void> {
    if (this.restartPhase() !== "idle" && this.restartPhase() !== "failed") {
      return;
    }
    this.restartPhase.set("stopping");
    let before: string | undefined;
    try {
      before = (await firstValueFrom(this.info())).startedAt;
      await firstValueFrom(this.http.post("/api/system/restart", {}));
    } catch {
      this.restartPhase.set("failed");
      return;
    }

    const began = Date.now();
    await sleep(pollMs);
    this.restartPhase.set("starting");
    for (;;) {
      const elapsed = Date.now() - began;
      if (elapsed > giveUpAfterMs) {
        this.restartPhase.set("failed");
        return;
      }
      if (elapsed > slowAfterMs) {
        this.restartPhase.set("slow");
      }
      if (await this.isNewProcess(before)) {
        window.location.reload();
        return;
      }
      await sleep(pollMs);
    }
  }

  dismissRestart(): void {
    this.restartPhase.set("idle");
  }

  private async isNewProcess(before: string | undefined): Promise<boolean> {
    try {
      const res = await fetch("/status", { cache: "no-store" });
      if (!res.ok) {
        return false;
      }
      const now = (await firstValueFrom(this.info())).startedAt;
      return now !== before;
    } catch {
      return false;
    }
  }
}
