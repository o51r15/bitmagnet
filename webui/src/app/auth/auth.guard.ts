import { inject } from "@angular/core";
import { CanActivateFn, Router } from "@angular/router";
import { AuthService } from "./auth.service";

/**
 * Lets the user in when no password is set, when signed in, or when the local
 * network bypass applies; otherwise sends them to /login. If the status call
 * itself fails (server down) we let navigation continue so the page can show
 * its own error instead of a blank login loop.
 */
export const authGuard: CanActivateFn = async (_route, state) => {
  const auth = inject(AuthService);
  const router = inject(Router);

  try {
    const s = await auth.ensureLoaded();
    if (s.passwordSet && !s.authenticated) {
      return router.createUrlTree(["/login"], {
        queryParams:
          state.url && state.url !== "/" ? { return: state.url } : {},
      });
    }
  } catch {
    // fall through
  }
  return true;
};

/** Keeps signed-in users (and open installs) off the login page. */
export const loginPageGuard: CanActivateFn = async () => {
  const auth = inject(AuthService);
  const router = inject(Router);

  try {
    const s = await auth.ensureLoaded();
    if (!s.passwordSet || s.authenticated) {
      return router.createUrlTree(["/"]);
    }
  } catch {
    // show the page anyway
  }
  return true;
};
