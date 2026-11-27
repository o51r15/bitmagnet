import { TestBed } from "@angular/core/testing";
import { provideHttpClient } from "@angular/common/http";
import {
  HttpTestingController,
  provideHttpClientTesting,
} from "@angular/common/http/testing";
import {
  ActivatedRouteSnapshot,
  provideRouter,
  Router,
  RouterStateSnapshot,
  UrlTree,
} from "@angular/router";
import { setupGuard } from "./setup.guard";
import { SetupService } from "./setup.service";

describe("setupGuard", () => {
  let http: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideRouter([]),
        provideHttpClient(),
        provideHttpClientTesting(),
      ],
    });
    http = TestBed.inject(HttpTestingController);
  });

  const run = () =>
    TestBed.runInInjectionContext(() =>
      setupGuard({} as ActivatedRouteSnapshot, {} as RouterStateSnapshot),
    ) as Promise<boolean | UrlTree>;

  const steps = {
    password: "todo",
    tmdb: "todo",
    mode: "todo",
    prowlarr: "todo",
    arr: "todo",
  } as const;

  it("sends a new install to /setup", async () => {
    const p = run();
    http.expectOne("/api/setup/status").flush({ completed: false, steps });
    const res = await p;
    expect(res instanceof UrlTree).toBeTrue();
    expect(TestBed.inject(Router).serializeUrl(res as UrlTree)).toBe("/setup");
  });

  it("lets a set-up install through", async () => {
    TestBed.inject(SetupService).status.set({ completed: true, steps });
    expect(await run()).toBeTrue();
  });

  it("does not trap the user when the status call fails", async () => {
    const p = run();
    http
      .expectOne("/api/setup/status")
      .flush({}, { status: 500, statusText: "error" });
    expect(await p).toBeTrue();
  });
});
