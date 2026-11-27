import { TestBed } from "@angular/core/testing";
import {
  HttpClient,
  provideHttpClient,
  withInterceptors,
} from "@angular/common/http";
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
import { authGuard, loginPageGuard } from "./auth.guard";
import { authInterceptor } from "./auth.interceptor";
import { AuthService, AuthStatus } from "./auth.service";
import { safeReturnUrl } from "./login.component";

const status = (over: Partial<AuthStatus>): AuthStatus => ({
  method: "password",
  passwordSet: true,
  authenticated: false,
  localBypass: false,
  torznabKeyRequired: true,
  ...over,
});

describe("auth", () => {
  let auth: AuthService;
  let http: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideRouter([]),
        provideHttpClient(withInterceptors([authInterceptor])),
        provideHttpClientTesting(),
      ],
    });
    auth = TestBed.inject(AuthService);
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => http.verify());

  const runGuard = (url: string) =>
    TestBed.runInInjectionContext(() =>
      authGuard({} as ActivatedRouteSnapshot, { url } as RouterStateSnapshot),
    ) as Promise<boolean | UrlTree>;

  it("lets everyone in when no password is set (upgrade path)", async () => {
    auth.status.set(status({ passwordSet: false, authenticated: true }));
    expect(await runGuard("/torrents")).toBeTrue();
  });

  it("sends signed-out users to /login with a return URL", async () => {
    auth.status.set(status({}));
    const res = await runGuard("/prowlarr");
    expect(res instanceof UrlTree).toBeTrue();
    expect(TestBed.inject(Router).serializeUrl(res as UrlTree)).toBe(
      "/login?return=%2Fprowlarr",
    );
  });

  it("lets signed-in users through", async () => {
    auth.status.set(status({ authenticated: true }));
    expect(await runGuard("/torrents")).toBeTrue();
  });

  it("keeps open installs off the login page", async () => {
    auth.status.set(status({ passwordSet: false, authenticated: true }));
    const res = await TestBed.runInInjectionContext(() =>
      loginPageGuard({} as ActivatedRouteSnapshot, {} as RouterStateSnapshot),
    );
    expect(res instanceof UrlTree).toBeTrue();
  });

  it("loads the status from the server on first use", async () => {
    const p = runGuard("/torrents");
    http.expectOne("/api/auth/status").flush(status({}));
    expect((await p) instanceof UrlTree).toBeTrue();
  });

  it("redirects to login when an API call returns 401", () => {
    auth.status.set(status({ authenticated: true }));
    const router = TestBed.inject(Router);
    const nav = spyOn(router, "navigate").and.resolveTo(true);

    TestBed.inject(HttpClient)
      .get("/api/settings")
      .subscribe({ error: () => undefined });
    http
      .expectOne("/api/settings")
      .flush({}, { status: 401, statusText: "Unauthorized" });

    expect(nav).toHaveBeenCalled();
    expect(auth.status()?.authenticated).toBeFalse();
  });

  it("does not redirect on a wrong-password 401 from the login call", () => {
    const nav = spyOn(TestBed.inject(Router), "navigate");
    auth.login("admin", "x").subscribe({ error: () => undefined });
    http
      .expectOne("/api/auth/login")
      .flush({}, { status: 401, statusText: "Unauthorized" });
    expect(nav).not.toHaveBeenCalled();
  });

  it("only returns to paths inside the app", () => {
    expect(safeReturnUrl("/prowlarr")).toBe("/prowlarr");
    expect(safeReturnUrl("https://evil.example")).toBe("/");
    expect(safeReturnUrl("//evil.example")).toBe("/");
    expect(safeReturnUrl("/login")).toBe("/");
    expect(safeReturnUrl(undefined)).toBe("/");
  });
});
