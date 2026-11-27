import { inject } from "@angular/core";
import { Apollo } from "apollo-angular";
import { BehaviorSubject, filter, map } from "rxjs";
import * as generated from "../graphql/generated";

export type HealthStatus =
  generated.HealthStatus | "started" | "error" | "degraded";

const icons: Record<HealthStatus, string> = {
  error: "error",
  degraded: "warning",
  down: "warning",
  unknown: "pending",
  inactive: "circle",
  up: "check_circle",
  started: "play_circle",
};

type Check = generated.HealthCheck & {
  icon: string;
};

type Worker = generated.Worker & {
  icon: string;
};

type Result = {
  status: HealthStatus;
  checks: Check[];
  workers: Worker[];
  error: Error | null;
  icon: string;
};

const initialResult: Result = {
  status: "unknown",
  checks: [],
  icon: icons.unknown,
  workers: [],
  error: null,
};

const pollInterval = 10000;

export class HealthService {
  private apollo = inject(Apollo);

  private resultSubject = new BehaviorSubject<Result>(initialResult);

  result$ = this.resultSubject.asObservable();

  result = initialResult;

  constructor() {
    this.watchQuery();
    this.result$.subscribe((result) => {
      this.result = result;
    });
  }

  private watchQuery() {
    this.apollo
      .watchQuery<
        generated.HealthCheckQuery,
        generated.HealthCheckQueryVariables
      >({
        query: generated.HealthCheckDocument,
        fetchPolicy: "no-cache",
        pollInterval,
      })
      .valueChanges.pipe(
        // Apollo Client 4 delivers network and GraphQL errors through `next`
        // (the observable keeps polling), and may emit an initial result with
        // no data while loading. Skip the empty emission; map the others.
        map((r): Result | null => {
          if (r.error) {
            return errorResult(r.error);
          }
          if (r.dataState !== "complete") {
            return null;
          }
          const data = r.data;
          return {
            status:
              data.health.status === "down" ? "degraded" : data.health.status,
            checks: data.health.checks.map((c) => ({
              ...c,
              icon: icons[c.status],
            })),
            workers: data.workers.listAll.workers.map((w) => ({
              ...w,
              icon: icons[w.started ? "started" : "inactive"],
            })),
            icon: icons[data.health.status],
            error: null,
          };
        }),
        filter((r): r is Result => r !== null),
      )
      .subscribe({
        next: (result) => this.resultSubject.next(result),
        // Only non-recoverable failures end the observable now; start over.
        error: (error: Error) => {
          this.resultSubject.next(errorResult(error));
          setTimeout(this.watchQuery.bind(this), pollInterval);
        },
      });
  }
}

function errorResult(error: unknown): Result {
  return {
    status: "error",
    checks: [],
    workers: [],
    error: toError(error),
    icon: icons.error,
  };
}

// Apollo Client 4 passes network failures through as-is (for HttpLink that is
// an Angular HttpErrorResponse, not an Error), so normalize for display.
function toError(error: unknown): Error {
  if (error instanceof Error) {
    return error;
  }
  if (
    typeof error === "object" &&
    error !== null &&
    typeof (error as { message?: unknown }).message === "string"
  ) {
    return new Error((error as { message: string }).message);
  }
  return new Error(String(error));
}
