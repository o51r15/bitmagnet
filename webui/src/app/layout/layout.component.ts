import {
  ChangeDetectionStrategy,
  Component,
  HostListener,
  computed,
  inject,
  signal,
} from "@angular/core";
import { toSignal } from "@angular/core/rxjs-interop";
import { NavigationEnd, Router } from "@angular/router";
import { filter, map } from "rxjs";
import { ThemeManager } from "../themes/theme-manager.service";
import { VersionComponent } from "../version/version.component";
import { TranslateManager } from "../i18n/translate-manager.service";
import { HealthModule } from "../health/health.module";
import { ThemeEmitterComponent } from "../themes/theme-emitter.component";
import { AppModule } from "../app.module";
import { AuthService } from "../auth/auth.service";
import { BrowserStorageService } from "../browser-storage/browser-storage.service";
import { RestartBarComponent } from "../system/restart-bar.component";
import { RestartOverlayComponent } from "../system/restart-overlay.component";

export interface NavItem {
  path: string;
  label: string;
  icon?: string;
  svgIcon?: string;
}

export interface NavGroup {
  label: string;
  items: NavItem[];
}

export const navGroups: NavGroup[] = [
  {
    label: "layout.group_find",
    items: [
      { path: "/torrents", label: "routes.search", icon: "search" },
      { path: "/overview", label: "routes.overview", icon: "space_dashboard" },
    ],
  },
  {
    label: "layout.group_manage",
    items: [
      { path: "/sources", label: "routes.sources", icon: "hub" },
      { path: "/settings", label: "routes.settings", icon: "tune" },
      { path: "/system", label: "routes.system", icon: "monitor_heart" },
    ],
  },
];

/** Flat list, kept for callers that only need the destinations. */
export const navItems: NavItem[] = navGroups.flatMap((g) => g.items);

/** Second-level labels shown after the section name in the top bar. */
const SUBSECTIONS: Record<string, string> = {
  dht: "routes.dht",
  prowlarr: "routes.prowlarr",
  rss: "routes.rss_feeds",
  import: "routes.import",
  queues: "routes.queues",
  permalink: "routes.torrents",
};

const COLLAPSED_KEY = "bitmagnet-nav-collapsed";

@Component({
  selector: "app-layout",
  templateUrl: "./layout.component.html",
  styleUrl: "./layout.component.scss",
  changeDetection: ChangeDetectionStrategy.OnPush,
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
  router = inject(Router);
  auth = inject(AuthService);
  private storage = inject(BrowserStorageService);

  navGroups = navGroups;

  /** Desktop: icon-only rail. Remembered per browser. */
  collapsed = signal(this.storage.get(COLLAPSED_KEY) === "1");
  /** Phone: slide-over menu open. */
  navOpen = signal(false);

  private url = toSignal(
    this.router.events.pipe(
      filter((e) => e instanceof NavigationEnd),
      map((e) => e.urlAfterRedirects),
    ),
    { initialValue: this.router.url },
  );

  /** Section and subsection for the top bar, as translation keys. */
  readonly heading = computed(() => {
    const [path] = this.url().split(/[?#]/);
    const parts = path.split("/").filter(Boolean);
    const item = navItems.find((i) => i.path === "/" + (parts[0] ?? ""));
    const sub = parts[1] ? SUBSECTIONS[parts[1]] : undefined;
    return { section: item?.label ?? "", sub: sub ?? "" };
  });

  constructor() {
    this.router.events
      .pipe(filter((e) => e instanceof NavigationEnd))
      .subscribe(() => this.navOpen.set(false));
  }

  isActive(path: string): boolean {
    const url = this.url();
    return (
      url === path || url.startsWith(path + "/") || url.startsWith(path + "?")
    );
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

  search(input: HTMLInputElement): void {
    const q = input.value.trim();
    void this.router.navigate(["/torrents"], {
      // Same encoding the Search page writes, so its parser reads it back.
      queryParams: q ? { query: encodeURIComponent(q) } : {},
    });
    input.blur();
  }

  /** "/" focuses the search box, unless the user is typing somewhere. */
  @HostListener("document:keydown", ["$event"])
  onKey(e: KeyboardEvent): void {
    if (e.key !== "/" || e.ctrlKey || e.metaKey || e.altKey) {
      return;
    }
    const t = e.target as HTMLElement | null;
    if (
      t &&
      (t.isContentEditable ||
        ["INPUT", "TEXTAREA", "SELECT"].includes(t.tagName))
    ) {
      return;
    }
    const box = document.getElementById("bm-global-search");
    if (box && box.offsetParent !== null) {
      e.preventDefault();
      box.focus();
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
