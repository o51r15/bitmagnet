import { Routes } from "@angular/router";
import { authGuard, loginPageGuard } from "./auth/auth.guard";
import { setupGuard } from "./setup/setup.guard";

/** Asks before leaving a page with unsaved edits. */
const unsavedChangesGuard = (c: { hasUnsavedChanges?: () => boolean }) =>
  !c.hasUnsavedChanges?.() ||
  window.confirm("You have unsaved changes. Leave anyway?");

const appRoutes: Routes = [
  {
    path: "",
    pathMatch: "full",
    redirectTo: "torrents",
  },
  {
    path: "torrents",
    loadComponent: () =>
      import("./torrents/torrents.component").then((c) => c.TorrentsComponent),
    children: [
      {
        path: "",
        loadComponent: () =>
          import("./torrents/torrents-search.component").then(
            (c) => c.TorrentsSearchComponent,
          ),
      },
      {
        path: "permalink/:infoHash",
        loadComponent: () =>
          import("./torrents/torrent-permalink.component").then(
            (c) => c.TorrentPermalinkComponent,
          ),
      },
    ],
  },
  {
    path: "overview",
    loadComponent: () =>
      import("./overview/overview.component").then((c) => c.OverviewComponent),
  },
  {
    path: "sources",
    loadComponent: () =>
      import("./sources/sources.component").then((c) => c.SourcesComponent),
    children: [
      { path: "", pathMatch: "full", redirectTo: "dht" },
      {
        path: "dht",
        loadComponent: () =>
          import("./sources/dht-source.component").then(
            (c) => c.DhtSourceComponent,
          ),
      },
      {
        path: "prowlarr",
        loadComponent: () =>
          import("./prowlarr/prowlarr.component").then(
            (c) => c.ProwlarrComponent,
          ),
        canDeactivate: [unsavedChangesGuard],
      },
      {
        path: "rss",
        loadComponent: () =>
          import("./rss-feeds/rss-feeds.component").then(
            (c) => c.RssFeedsComponent,
          ),
      },
      {
        path: "import",
        loadComponent: () =>
          import("./import/import.component").then((c) => c.ImportComponent),
      },
    ],
  },
  { path: "settings", pathMatch: "full", redirectTo: "settings/general" },
  {
    path: "settings/:section",
    loadComponent: () =>
      import("./settings/settings.component").then((c) => c.SettingsComponent),
    canDeactivate: [unsavedChangesGuard],
  },
  {
    path: "system",
    loadComponent: () =>
      import("./system/system.component").then((c) => c.SystemComponent),
    children: [
      { path: "", pathMatch: "full", redirectTo: "queues" },
      { path: "queues", pathMatch: "full", redirectTo: "queues/visualize" },
      {
        path: "queues",
        loadComponent: () =>
          import("./dashboard/queue/queue-dashboard.component").then(
            (c) => c.QueueDashboardComponent,
          ),
        children: [
          {
            path: "visualize",
            loadComponent: () =>
              import("./dashboard/queue/queue-visualize.component").then(
                (c) => c.QueueVisualizeComponent,
              ),
          },
          {
            path: "jobs",
            loadComponent: () =>
              import("./dashboard/queue/queue-jobs.component").then(
                (c) => c.QueueJobsComponent,
              ),
          },
          {
            path: "admin",
            loadComponent: () =>
              import("./dashboard/queue/queue-admin.component").then(
                (c) => c.QueueAdminComponent,
              ),
          },
        ],
      },
    ],
  },
  // Old addresses keep working.
  { path: "dashboard", pathMatch: "full", redirectTo: "overview" },
  { path: "dashboard/torrents", redirectTo: "overview" },
  { path: "dashboard/queues", redirectTo: "system/queues" },
  { path: "dashboard/queues/:tab", redirectTo: "system/queues/:tab" },
  { path: "prowlarr", redirectTo: "sources/prowlarr" },
  { path: "rss-feeds", redirectTo: "sources/rss" },
  { path: "import", redirectTo: "sources/import" },
  {
    path: "**",
    loadComponent: () =>
      import("./not-found/not-found.component").then(
        (c) => c.NotFoundComponent,
      ),
  },
];

export const routes: Routes = [
  {
    path: "login",
    canActivate: [loginPageGuard],
    loadComponent: () =>
      import("./auth/login.component").then((c) => c.LoginComponent),
  },
  {
    // Phase 5 design review: sample data only, shown without the app chrome.
    path: "design",
    canActivate: [authGuard],
    loadComponent: () =>
      import("./design/design.component").then((c) => c.DesignComponent),
  },
  {
    path: "setup",
    canActivate: [authGuard],
    loadComponent: () =>
      import("./setup/setup.component").then((c) => c.SetupComponent),
  },
  {
    path: "",
    canActivateChild: [authGuard, setupGuard],
    children: appRoutes,
  },
];
