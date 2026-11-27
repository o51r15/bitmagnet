import { HttpClient } from "@angular/common/http";
import { computed, inject, Injectable, signal } from "@angular/core";
import { firstValueFrom, Observable, tap } from "rxjs";

export interface AuthStatus {
  method: "password" | "none";
  passwordSet: boolean;
  authenticated: boolean;
  localBypass: boolean;
  username?: string;
  torznabKeyRequired: boolean;
}

export interface PasswordChange {
  username?: string;
  currentPassword?: string;
  newPassword: string;
}

const base = "/api/auth";

/** Login state. `status` is null until the first /api/auth/status answer. */
@Injectable({ providedIn: "root" })
export class AuthService {
  private http = inject(HttpClient);

  readonly status = signal<AuthStatus | null>(null);

  /** True when a password exists and this browser has to sign in to use the app. */
  readonly loginRequired = computed(() => {
    const s = this.status();
    return !!s && s.passwordSet && !s.authenticated;
  });

  /** Signed in with a real session (so "Log out" makes sense). */
  readonly canLogout = computed(() => {
    const s = this.status();
    return (
      !!s &&
      s.method === "password" &&
      s.passwordSet &&
      s.authenticated &&
      !s.localBypass
    );
  });

  refresh(): Observable<AuthStatus> {
    return this.http
      .get<AuthStatus>(`${base}/status`)
      .pipe(tap((s) => this.status.set(s)));
  }

  /** Loads the status once; later calls reuse it. */
  async ensureLoaded(): Promise<AuthStatus> {
    const s = this.status();
    if (s) {
      return s;
    }
    return firstValueFrom(this.refresh());
  }

  login(username: string, password: string): Observable<unknown> {
    return this.http.post(`${base}/login`, { username, password });
  }

  logout(): Observable<unknown> {
    return this.http.post(`${base}/logout`, {});
  }

  setPassword(change: PasswordChange): Observable<unknown> {
    return this.http.put(`${base}/password`, change);
  }

  apiKey(): Observable<{ apiKey: string }> {
    return this.http.get<{ apiKey: string }>(`${base}/apikey`);
  }

  regenerateApiKey(): Observable<{ apiKey: string }> {
    return this.http.post<{ apiKey: string }>(`${base}/apikey/regenerate`, {});
  }

  /** Called when any request comes back 401: our session is gone. */
  markSignedOut(): void {
    const s = this.status();
    if (s) {
      this.status.set({ ...s, authenticated: false, username: undefined });
    }
  }
}
