import { Component, inject, Input, OnInit } from "@angular/core";
import { BaseChartDirective } from "ng2-charts";
import { Chart, ChartConfiguration, ChartType } from "chart.js";
import { Observable } from "rxjs";
import { TranslocoDirective, TranslocoService } from "@jsverse/transloco";
import { MatIcon } from "@angular/material/icon";
import { MatTooltip } from "@angular/material/tooltip";
import { ThemeInfoService } from "../themes/theme-info.service";
import { BreakpointsService } from "../layout/breakpoints.service";
import { ChartAdapter } from "./types";

@Component({
  selector: "app-chart",
  imports: [BaseChartDirective, TranslocoDirective, MatIcon, MatTooltip],
  templateUrl: "./chart.component.html",
  styleUrl: "./chart.component.scss",
})
export class ChartComponent<
  Data = unknown,
  Type extends ChartType = ChartType,
> implements OnInit {
  private themeInfo = inject(ThemeInfoService);
  private transloco = inject(TranslocoService);
  breakpoints = inject(BreakpointsService);

  @Input() title: string;
  @Input() $data: Observable<Data> = new Observable();
  @Input() adapter: ChartAdapter<Data, Type>;
  @Input() width: number = 500;
  @Input() height: number = 500;

  chartConfig: ChartConfiguration;

  private data: Data;

  protected legend = true;

  ngOnInit() {
    this.updateChart();
    this.$data.subscribe((data) => {
      this.data = data;
      this.updateChart();
    });
    this.themeInfo.info$.subscribe(() => {
      this.updateChart();
    });
    this.transloco.langChanges$.subscribe(() => {
      this.updateChart();
    });
  }

  protected toggleLegend() {
    this.legend = !this.legend;
    this.updateChart();
  }

  private updateChart() {
    applyThemeDefaults();
    this.chartConfig = this.adapter.create(this.data, {
      legend: this.legend,
    }) as ChartConfiguration;
  }
}

/**
 * Chart.js draws on a canvas and cannot read CSS variables, so copy the
 * theme's text, grid and font into its global defaults before each render.
 */
function applyThemeDefaults(): void {
  if (typeof document === "undefined") {
    return;
  }
  const css = getComputedStyle(document.documentElement);
  const read = (name: string, fallback: string) =>
    css.getPropertyValue(name).trim() || fallback;
  Chart.defaults.color = read("--text-muted", "#9aa1ab");
  Chart.defaults.borderColor = read("--border", "rgba(127,127,127,0.2)");
  Chart.defaults.font.family = read("--font", "system-ui, sans-serif");
  Chart.defaults.font.size = 12;
  // Plugin defaults exist only once the plugins are registered.
  const legend = Chart.defaults.plugins?.legend;
  if (legend?.labels) {
    legend.labels.boxWidth = 10;
    legend.labels.boxHeight = 10;
    legend.position = "bottom";
  }
  const tooltip = Chart.defaults.plugins?.tooltip;
  if (tooltip) {
    tooltip.backgroundColor = read("--text", "#222");
    tooltip.titleColor = read("--bg", "#fff");
    tooltip.bodyColor = read("--bg", "#fff");
    tooltip.cornerRadius = 6;
  }
}
