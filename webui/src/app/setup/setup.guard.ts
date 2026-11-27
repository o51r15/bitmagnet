import { inject } from "@angular/core";
import { CanActivateFn, Router } from "@angular/router";
import { SetupService } from "./setup.service";

/**
 * Sends a brand-new install to the setup wizard. Existing installs are marked
 * complete by migration 00030 and never see it. If the status call fails we
 * let the user through rather than trapping them.
 */
export const setupGuard: CanActivateFn = async () => {
  const setup = inject(SetupService);
  const router = inject(Router);
  try {
    const s = await setup.ensureLoaded();
    if (!s.completed) {
      return router.createUrlTree(["/setup"]);
    }
  } catch {
    // fall through
  }
  return true;
};
