import {
  AfterViewInit,
  Component,
  inject,
  ViewChildren,
  ViewEncapsulation,
} from "@angular/core";
import { themeColors } from "./theme-constants";
import { ThemeEmitterColorComponent } from "./theme-emitter-color.component";
import { ThemeColors } from "./theme-types";
import { ThemeInfoService } from "./theme-info.service";
import { ThemeManager } from "./theme-manager.service";

/**
 * Reads the theme's colours from hidden elements (styled from the design
 * tokens) and publishes them for the charts, which cannot use CSS variables.
 */
@Component({
  selector: "app-theme-emitter",
  templateUrl: "./theme-emitter.component.html",
  imports: [ThemeEmitterColorComponent],
  styleUrl: "./theme-emitter.component.scss",
  encapsulation: ViewEncapsulation.None,
})
export class ThemeEmitterComponent implements AfterViewInit {
  private service = inject(ThemeInfoService);
  private themeManager = inject(ThemeManager);

  themeColors = themeColors;

  @ViewChildren(ThemeEmitterColorComponent)
  elements: ThemeEmitterColorComponent[];

  constructor() {
    this.themeManager.mode$.subscribe(() => {
      this.updateThemeColors();
    });
  }

  ngAfterViewInit() {
    this.updateThemeColors();
  }

  updateThemeColors() {
    const colors: Partial<ThemeColors> = {};
    for (const color of this.elements ?? []) {
      colors[color.color] = getComputedStyle(
        color.element.nativeElement as Element,
      ).color;
    }
    this.service.setInfo({
      colors: colors as ThemeColors,
      type: this.themeManager.mode(),
    });
  }
}
