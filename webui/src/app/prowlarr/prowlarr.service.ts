import { HttpClient } from "@angular/common/http";
import { inject, Injectable } from "@angular/core";
import { Observable } from "rxjs";

export type Origin = "env" | "db" | "yaml" | "none";

export type CompatStatus =
  | "untested"
  | "compatible"
  | "no_hashes"
  | "inconclusive"
  | "error"
  | "usenet"
  | "disabled"
  | "self";

export interface ConnectionInfo {
  origin: Origin;
  url: string;
  hasApiKey: boolean;
  selectionFromDb: boolean;
  yamlIndexerCount?: number;
  lastError?: string;
}

export interface TestResult {
  ok: boolean;
  version?: string;
  url?: string;
  error?: string;
  errorCode?: string;
}

export interface IndexerView {
  id: number;
  name: string;
  protocol: string;
  privacy: string;
  enabledInProwlarr: boolean;
  categories: { id: number; name: string }[] | null;
  selected: boolean;
  intervalSecs: number;
  selectedCategories: number[];
  compat: { status: CompatStatus; reason?: string; testedAt?: string };
  testing: boolean;
  crawling: boolean;
  lastCrawlAt?: string;
  lastImported?: number;
  lastError?: string;
  torrentCount: number;
}

export interface IndexerSelection {
  id: number;
  selected: boolean;
  intervalSecs: number;
  categories: number[];
}

/** Statuses that can never be crawled; their checkbox is disabled. */
export const unusableStatuses: ReadonlySet<CompatStatus> = new Set([
  "no_hashes",
  "usenet",
  "disabled",
  "self",
]);

const base = "/api/prowlarr";

@Injectable({ providedIn: "root" })
export class ProwlarrService {
  private http = inject(HttpClient);

  connection(): Observable<ConnectionInfo> {
    return this.http.get<ConnectionInfo>(`${base}/connection`);
  }

  testConnection(url: string, apiKey: string): Observable<TestResult> {
    return this.http.post<TestResult>(`${base}/connection/test`, {
      url,
      apiKey,
    });
  }

  /** Errors with status 422 carry a TestResult explaining why. */
  saveConnection(url: string, apiKey: string): Observable<TestResult> {
    return this.http.put<TestResult>(`${base}/connection`, { url, apiKey });
  }

  indexers(): Observable<IndexerView[]> {
    return this.http.get<IndexerView[]>(`${base}/indexers`);
  }

  testIndexers(ids: number[] = []): Observable<{ started: number }> {
    return this.http.post<{ started: number }>(`${base}/indexers/test`, {
      ids,
    });
  }

  saveIndexers(selections: IndexerSelection[]): Observable<void> {
    return this.http.put<void>(`${base}/indexers`, selections);
  }

  importYaml(): Observable<{ imported: number }> {
    return this.http.post<{ imported: number }>(`${base}/import-yaml`, {});
  }

  crawl(ids: number[]): Observable<unknown> {
    return this.http.post(`${base}/crawl`, { indexerIds: ids });
  }
}
