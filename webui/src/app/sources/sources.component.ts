import { ChangeDetectionStrategy, Component } from "@angular/core";
import { AppModule } from "../app.module";
import { PageHeaderComponent } from "../ui";

export const sourceTabs = [
  { path: "dht", label: "sources.tabs.dht", icon: "travel_explore" },
  { path: "prowlarr", label: "routes.prowlarr", icon: "rss_feed" },
  { path: "rss", label: "routes.rss_feeds", icon: "dynamic_feed" },
  { path: "import", label: "routes.import", icon: "upload_file" },
];

/** Every place torrents come from, one tab each. */
@Component({
  selector: "app-sources",
  imports: [AppModule, PageHeaderComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <ng-container *transloco="let t">
      <div class="page">
        <app-page-header
          [title]="t('routes.sources')"
          [subtitle]="t('sources.subtitle')"
        />
        <nav mat-tab-nav-bar [tabPanel]="panel" mat-stretch-tabs="false">
          @for (tab of tabs; track tab.path) {
            <a
              mat-tab-link
              [routerLink]="tab.path"
              routerLinkActive
              #rla="routerLinkActive"
              [active]="rla.isActive"
            >
              <mat-icon>{{ tab.icon }}</mat-icon>
              <span class="tab-label">{{ t(tab.label) }}</span>
            </a>
          }
        </nav>
        <mat-tab-nav-panel #panel>
          <router-outlet />
        </mat-tab-nav-panel>
      </div>
    </ng-container>
  `,
  styleUrl: "./sources.component.scss",
})
export class SourcesComponent {
  tabs = sourceTabs;
}
