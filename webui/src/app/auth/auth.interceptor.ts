import { HttpErrorResponse, HttpInterceptorFn } from "@angular/common/http";
import { inject } from "@angular/core";
import { Router } from "@angular/router";
import { catchError, throwError } from "rxjs";
import { AuthService } from "./auth.service";

/** Requests whose 401 means "wrong credentials", not "session expired". */
const ownAuthCalls = ["/api/auth/login", "/api/auth/password"];

/** Sends the user to the login page when the session has gone. */
export function redirectToLogin(router: Router, auth: AuthService): void {
  auth.markSignedOut();
  // During a navigation (e.g. the first page load) the route guard redirects
  // with the right return URL; navigating here too would race it and lose it.
  if (router.getCurrentNavigation()) {
    return;
  }
  const current = router.url;
  if (current.startsWith("/login")) {
    return;
  }
  void router.navigate(["/login"], {
    queryParams: current && current !== "/" ? { return: current } : {},
  });
}

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const router = inject(Router);
  const auth = inject(AuthService);

  return next(req).pipe(
    catchError((err: unknown) => {
      if (
        err instanceof HttpErrorResponse &&
        err.status === 401 &&
        !ownAuthCalls.some((p) => req.url.includes(p))
      ) {
        redirectToLogin(router, auth);
      }
      return throwError(() => err);
    }),
  );
};
