import { Component, inject, signal } from "@angular/core";
import { NavigationEnd, Router } from "@angular/router";
import { Title } from "@angular/platform-browser";
import { filter } from "rxjs";
import { ThemeManager } from "../themes/theme-manager.service";
import { VersionComponent } from "../version/version.component";
import { TranslateManager } from "../i18n/translate-manager.service";
import { HealthModule } from "../health/health.module";
import { HealthService } from "../health/health.service";
import { ThemeEmitterComponent } from "../themes/theme-emitter.component";
import { AppModule } from "../app.module";
import { AuthService } from "../auth/auth.service";
import { BrowserStorageService } from "../browser-storage/browser-storage.service";
import { RestartBarComponent } from "../system/restart-bar.component";
import { RestartOverlayComponent } from "../system/restart-overlay.component";
import { BreakpointsService } from "./breakpoints.service";

export interface NavItem {
  path: string;
  label: string;
  icon?: string;
  svgIcon?: string;
}

export const navItems: NavItem[] = [
  { path: "/torrents", label: "routes.search", svgIcon: "magnet" },
  { path: "/overview", label: "routes.overview", icon: "space_dashboard" },
  { path: "/sources", label: "routes.sources", icon: "hub" },
  { path: "/settings", label: "routes.settings", icon: "settings" },
  { path: "/system", label: "routes.system", icon: "monitor_heart" },
];

const COLLAPSED_KEY = "bitmagnet-nav-collapsed";

@Component({
  selector: "app-layout",
  templateUrl: "./layout.component.html",
  styleUrl: "./layout.component.scss",
  imports: [
    AppModule,
    HealthModule,
    ThemeEmitterComponent,
    VersionComponent,
    RestartBarComponent,
    RestartOverlayComponent,
  ],
})
export class LayoutComponent {
  themeManager = inject(ThemeManager);
  translateManager = inject(TranslateManager);
  breakpoints = inject(BreakpointsService);
  title = inject(Title);
  router = inject(Router);
  health = inject(HealthService);
  auth = inject(AuthService);
  private storage = inject(BrowserStorageService);

  navItems = navItems;

  /** Desktop: rail with icons only. Remembered per browser. */
  collapsed = signal(this.storage.get(COLLAPSED_KEY) === "1");
  /** Phone: slide-over menu open. */
  navOpen = signal(false);

  constructor() {
    this.router.events
      .pipe(filter((e) => e instanceof NavigationEnd))
      .subscribe(() => this.navOpen.set(false));
  }

  get wide(): boolean {
    return this.breakpoints.sizeAtLeast("Medium");
  }

  toggleCollapsed(): void {
    const next = !this.collapsed();
    this.collapsed.set(next);
    if (next) {
      this.storage.set(COLLAPSED_KEY, "1");
    } else {
      this.storage.remove(COLLAPSED_KEY);
    }
  }

  logout(): void {
    const toLogin = () => void this.router.navigate(["/login"]);
    this.auth.logout().subscribe({
      complete: () => this.auth.refresh().subscribe({ complete: toLogin }),
      error: toLogin,
    });
  }
}
