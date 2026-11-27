import { Component } from "@angular/core";
import { AppModule } from "../app.module";
import { DocumentTitleComponent } from "../layout/document-title.component";
import { StateComponent } from "../ui";

@Component({
  selector: "app-not-found",
  imports: [AppModule, DocumentTitleComponent, StateComponent],
  templateUrl: "./not-found.component.html",
  styleUrl: "./not-found.component.scss",
})
export class NotFoundComponent {}
