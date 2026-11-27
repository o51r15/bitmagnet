import { Component } from "@angular/core";
import { HealthModule } from "../health/health.module";
import { AppModule } from "../app.module";
import { DocumentTitleComponent } from "../layout/document-title.component";
import { IngestStatusComponent } from "../ingest-status/ingest-status.component";

@Component({
  selector: "app-dashboard",
  templateUrl: "./dashboard-home.component.html",
  styleUrl: "./dashboard-home.component.scss",
  imports: [
    AppModule,
    HealthModule,
    DocumentTitleComponent,
    IngestStatusComponent,
  ],
})
export class DashboardHomeComponent {}
