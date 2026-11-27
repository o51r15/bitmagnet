import { HttpErrorResponse } from "@angular/common/http";

function hasErrorMessage(body: unknown): body is { error: string } {
  return (
    typeof body === "object" &&
    body !== null &&
    typeof (body as Record<string, unknown>)["error"] === "string"
  );
}

/**
 * Extracts the human-readable message from a failed REST call. bitmagnet's
 * REST endpoints answer errors as `{"error": "..."}`; anything else (network
 * failure, proxy HTML page) falls back to the caller's message.
 */
export function apiErrorMessage(
  err: HttpErrorResponse,
  fallback: string,
): string {
  const body: unknown = err.error;
  return hasErrorMessage(body) && body.error !== "" ? body.error : fallback;
}
