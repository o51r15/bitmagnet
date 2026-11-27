import { Component, inject } from "@angular/core";
import { toSignal } from "@angular/core/rxjs-interop";
import { NavigationEnd, Router, RouterOutlet } from "@angular/router";
import { filter, map } from "rxjs";
import { MatIconRegistry } from "@angular/material/icon";
import { DomSanitizer } from "@angular/platform-browser";
import { LayoutComponent } from "./layout/layout.component";
import { initializeIcons } from "./app.icons";

@Component({
  selector: "app-root",
  imports: [RouterOutlet, LayoutComponent],
  templateUrl: "./app.component.html",
  styleUrl: "./app.component.scss",
})
export class AppComponent {
  title = "bitmagnet";
  private router = inject(Router);
  /** Pages shown without the app chrome (the login page). */
  bare = toSignal(
    this.router.events.pipe(
      filter((e) => e instanceof NavigationEnd),
      map((e) => e.urlAfterRedirects.startsWith("/login")),
    ),
    { initialValue: location.pathname.endsWith("/login") },
  );
  constructor(iconRegistry: MatIconRegistry, domSanitizer: DomSanitizer) {
    initializeIcons(iconRegistry, domSanitizer);
  }
}
