import { Component, inject } from "@angular/core";
import { MatDialog } from "@angular/material/dialog";
import { AppModule } from "../../app.module";
import { DocumentTitleComponent } from "../../layout/document-title.component";
import { SectionCardComponent } from "../../ui";
import { QueueEnqueueReprocessTorrentsBatchDialogComponent } from "./queue-enqueue-reprocess-torrents-batch-dialog.component";
import { QueuePurgeJobsDialogComponent } from "./queue-purge-jobs-dialog.component";

@Component({
  selector: "app-queue-admin",
  imports: [AppModule, DocumentTitleComponent, SectionCardComponent],
  templateUrl: "./queue-admin.component.html",
  styleUrl: "./queue-admin.component.scss",
})
export class QueueAdminComponent {
  readonly dialog = inject(MatDialog);

  openDialogPurgeJobs() {
    this.dialog.open(QueuePurgeJobsDialogComponent);
  }

  openDialogEnqueueReprocessTorrentsBatch() {
    this.dialog.open(QueueEnqueueReprocessTorrentsBatchDialogComponent);
  }
}
