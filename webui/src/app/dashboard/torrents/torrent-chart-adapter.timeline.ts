import { ChartConfiguration } from "chart.js";
import { inject, Injectable } from "@angular/core";
import { TranslocoService } from "@jsverse/transloco";
import { format as formatDate } from "date-fns/format";
import { ChartAdapter, FactoryParams } from "../../charting/types";
import { ThemeBaseColor, ThemeColor } from "../../themes/theme-types";
import { createThemeColor } from "../../themes/theme-utils";
import { ThemeInfoService } from "../../themes/theme-info.service";
import { resolveDateLocale } from "../../dates/dates.locales";
import {
  durationSeconds,
  eventNames,
  timeframeLengths,
} from "./torrent-metrics.constants";
import { BucketParams, EventName, Result } from "./torrent-metrics.types";
import { normalizeBucket } from "./torrent-metrics.utils";

/** Categorical palette for sources: distinct hues first, then lighter tints. */
const sourcePalette: ThemeBaseColor[] = [
  "primary",
  "secondary",
  "success",
  "caution",
  "tertiary",
  "error",
];

function sourceColour(
  colors: Partial<Record<ThemeColor, string>>,
  index: number,
  dark: boolean,
): string | undefined {
  const base = sourcePalette[index % sourcePalette.length];
  const round = Math.floor(index / sourcePalette.length) % 2;
  const hue = round === 0 ? (dark ? 60 : 50) : dark ? 80 : 40;
  return colors[createThemeColor(base, hue)];
}

// Kept for the event-only colours some callers may still reference.
export const eventColors: Record<EventName, ThemeBaseColor> = {
  created: "primary",
  updated: "secondary",
};

@Injectable({ providedIn: "root" })
export class TorrentChartAdapterTimeline implements ChartAdapter<
  Result,
  "line"
> {
  private themeInfo = inject(ThemeInfoService);
  private transloco = inject(TranslocoService);

  create(
    result: Result | undefined,
    params: FactoryParams,
  ): ChartConfiguration<"line"> {
    const { colors } = this.themeInfo.info;
    const labels = Array<string>();
    const datasets: ChartConfiguration<"line">["data"]["datasets"] = [];
    if (result) {
      const nonEmptySources = result.sourceSummaries.filter((q) => !q.isEmpty);
      const nonEmptyBuckets = Array.from(
        new Set(
          nonEmptySources.flatMap((q) =>
            q.events ? [q.events.earliestBucket, q.events.latestBucket] : [],
          ),
        ),
      ).sort();
      const now = new Date();
      const minBucket = Math.min(
        nonEmptyBuckets[0],
        normalizeBucket(
          now.getTime() -
            1000 * timeframeLengths[result.params.buckets.timeframe],
          result.params.buckets,
        ).index,
      );
      const maxBucket = Math.max(
        nonEmptyBuckets[nonEmptyBuckets.length - 1],
        normalizeBucket(now, result.params.buckets).index,
      );
      if (nonEmptyBuckets.length) {
        for (let i = minBucket; i <= maxBucket; i++) {
          labels.push(this.formatBucketKey(result.params.buckets, i));
        }
        const relevantEvents = eventNames.filter(
          (n) => (result.params.event ?? n) === n,
        );
        for (const source of nonEmptySources) {
          for (const event of relevantEvents) {
            const series = Array<number>();
            for (let i = minBucket; i <= maxBucket; i++) {
              series.push(
                source.events?.eventBuckets?.[event]?.entries?.[`${i}`]
                  ?.count ?? 0,
              );
            }
            // One colour per source (categorical palette); "updated" is dashed.
            const colour = sourceColour(
              colors,
              nonEmptySources.indexOf(source),
              this.themeInfo.isDark,
            );
            datasets.push({
              yAxisID: "yCount",
              label: [source.source, event].join("/"),
              data: series,
              borderColor: colour,
              backgroundColor: colour,
              borderDash: event === "updated" ? [5, 4] : undefined,
              borderWidth: 2,
              pointRadius: 0,
              pointHoverRadius: 4,
              pointBackgroundColor: colour,
              pointBorderColor: colour,
            });
          }
        }
      }
    }
    return {
      type: "line",
      options: {
        animation: false,
        responsive: true,
        elements: {
          line: {
            tension: 0.5,
          },
        },
        scales: {
          yCount: {
            position: "left",
            beginAtZero: true,
            ticks: {
              precision: 0,
              callback: (v) =>
                parseInt(v as string).toLocaleString(
                  this.transloco.getActiveLang(),
                ),
            },
          },
        },
        plugins: {
          legend: {
            display: params.legend,
          },
          decimation: {
            enabled: true,
          },
        },
      },
      data: {
        labels,
        datasets,
      },
    };
  }

  private formatBucketKey(params: BucketParams<false>, key: number): string {
    let formatStr: string;
    switch (params.duration) {
      case "day":
        formatStr = "d LLL";
        break;
      case "hour":
        formatStr = "d LLL H:00";
        break;
      case "minute":
        formatStr = "H:mm";
        break;
    }
    return formatDate(
      1000 * durationSeconds[params.duration] * params.multiplier * key,
      formatStr,
      {
        locale: resolveDateLocale(this.transloco.getActiveLang()),
      },
    );
  }
}
