import {
  ChangeDetectionStrategy,
  Component,
  inject,
  OnInit,
  signal,
} from "@angular/core";
import { HttpClient } from "@angular/common/http";
import { MatDialog } from "@angular/material/dialog";
import { Apollo, gql } from "apollo-angular";
import { AppModule } from "../app.module";
import { DocumentTitleComponent } from "../layout/document-title.component";
import { ErrorsService } from "../errors/errors.service";
import { SettingsService } from "../settings/settings.service";
import {
  FeedSetting,
  RssFeedDialogComponent,
} from "./rss-feed-dialog.component";

interface FeedStatus {
  name: string;
  sourceKey: string;
  url: string;
  enabled: boolean;
  interval: string;
  lastPolled?: string;
}

interface RssFeed {
  name: string;
  sourceKey: string;
  url: string;
  enabled: boolean;
  interval: string;
  lastPolled?: string;
  count: number;
  isEstimate: boolean;
}

interface TorrentSourceAgg {
  value: string;
  label: string;
  count: number;
  isEstimate: boolean;
}

const RSS_SOURCES_QUERY = gql`
  query RssSources {
    torrentContent {
      search(
        input: { limit: 1, facets: { torrentSource: { aggregate: true } } }
      ) {
        aggregations {
          torrentSource {
            value
            label
            count
            isEstimate
          }
        }
      }
    }
  }
`;

@Component({
  selector: "app-rss-feeds",
  imports: [AppModule, DocumentTitleComponent],
  templateUrl: "./rss-feeds.component.html",
  styleUrl: "./rss-feeds.component.scss",
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class RssFeedsComponent implements OnInit {
  private apollo = inject(Apollo);
  private http = inject(HttpClient);
  private errors = inject(ErrorsService);
  private settings = inject(SettingsService);
  private dialog = inject(MatDialog);

  /** rss.feeds exactly as configured (the dialog saves the whole list). */
  private feedSettings = signal<FeedSetting[]>([]);
  /** rss.feeds is set by an environment variable: read-only here. */
  locked = signal(false);

  feeds = signal<RssFeed[]>([]);
  loading = signal(true);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  error = signal<any>(null);
  polling = signal<Set<string>>(new Set());

  ngOnInit() {
    this.load();
  }

  private loadSettings() {
    this.settings.load().subscribe({
      next: (tree) => {
        const f = tree.fields.find((x) => x.path === "rss.feeds");
        this.locked.set(!!f?.locked);
        this.feedSettings.set((f?.value as FeedSetting[] | undefined) ?? []);
      },
      error: () => undefined,
    });
  }

  openDialog(name?: string): void {
    const all = this.feedSettings();
    this.dialog
      .open(RssFeedDialogComponent, {
        data: { feed: all.find((f) => f.name === name), all },
      })
      .afterClosed()
      .subscribe((saved?: boolean) => {
        if (saved) {
          // The list shown comes from the poller, which picks up the saved
          // feeds within a moment: reload now and once more shortly after.
          this.load();
          setTimeout(() => this.load(), 1500);
        }
      });
  }

  private load() {
    this.loadSettings();
    this.loading.set(true);
    // Fetch configured feeds and torrent-source counts in parallel.
    this.http.get<{ feeds: FeedStatus[] }>("/api/rss/feeds").subscribe({
      next: (res) => {
        const configured = res.feeds ?? [];
        this.apollo
          .query<{
            torrentContent: {
              search: {
                aggregations: {
                  torrentSource?: TorrentSourceAgg[];
                };
              };
            };
          }>({
            query: RSS_SOURCES_QUERY,
            fetchPolicy: "network-only",
          })
          .subscribe({
            next: (result) => {
              const aggs =
                result.data?.torrentContent?.search?.aggregations
                  ?.torrentSource ?? [];
              const countByKey = new Map(
                aggs
                  .filter((s) => s.value.startsWith("rss-"))
                  .map((s) => [
                    s.value,
                    { count: s.count, isEstimate: s.isEstimate },
                  ]),
              );
              this.feeds.set(
                configured.map((f) => {
                  const agg = countByKey.get(f.sourceKey);
                  return {
                    ...f,
                    count: agg?.count ?? 0,
                    isEstimate: agg?.isEstimate ?? false,
                  };
                }),
              );
              this.loading.set(false);
            },
            error: () => {
              // GraphQL failed — still show configured feeds with zero counts.
              this.feeds.set(
                configured.map((f) => ({ ...f, count: 0, isEstimate: false })),
              );
              this.loading.set(false);
            },
          });
      },
      error: (err) => {
        this.error.set(err);
        this.loading.set(false);
      },
    });
  }

  getSearchParams(sourceKey: string): Record<string, string> {
    return {
      facets: "torrent_source",
      torrent_source: sourceKey,
    };
  }

  isPolling(feedName: string): boolean {
    return this.polling().has(feedName);
  }

  pollNow(feedName: string): void {
    if (!feedName) return;

    this.polling.update((s) => new Set([...s, feedName]));

    this.http.post("/api/rss/poll", { feedNames: [feedName] }).subscribe({
      complete: () =>
        this.polling.update((s) => {
          const next = new Set(s);
          next.delete(feedName);
          return next;
        }),
      error: () => {
        this.errors.addError("RSS feed poll request failed");
        this.polling.update((s) => {
          const next = new Set(s);
          next.delete(feedName);
          return next;
        });
      },
    });
  }
}
