import { HttpClient } from "@angular/common/http";
import { Component, DestroyRef, inject, OnInit, signal } from "@angular/core";
import { takeUntilDestroyed } from "@angular/core/rxjs-interop";
import { catchError, of, switchMap, timer } from "rxjs";
import { SettingsService } from "../settings/settings.service";
import { HealthService } from "./health.service";

interface NodesReply {
  nodes: { paused: boolean; online: boolean }[];
  localCrawler: boolean;
}

/** Where DHT crawling happens: this install, nodes, both or nowhere. */
export interface DhtWhere {
  local: boolean;
  active: number;
  online: number;
}

export function dhtWhere(r: NodesReply): DhtWhere {
  const active = r.nodes.filter((n) => !n.paused);
  return {
    local: r.localCrawler,
    active: active.length,
    online: active.filter((n) => n.online).length,
  };
}

/** Translation key (under health.detail) and params explaining a check. */
export function checkDetail(
  key: string,
  status: string,
  dht: DhtWhere | null,
): { key: string; params?: Record<string, number> } | null {
  if (status === "unknown") return { key: "checking" };
  if (key === "dht" && dht) {
    const p = { online: dht.online, active: dht.active };
    if (dht.local && dht.active) return { key: "dht_both", params: p };
    if (dht.active) return { key: "dht_nodes", params: p };
    if (dht.local) return { key: "dht_here" };
    return { key: "dht_none" };
  }
  if (status === "inactive") {
    return { key: `${key}_off` };
  }
  if (status === "up") return { key: `${key}_up` };
  return null;
}

/** Translation key (under health.detail) explaining a worker's state. */
export function workerDetail(
  key: string,
  started: boolean,
  dht: DhtWhere | null,
  trimEnabled: boolean | null = null,
): string | null {
  if (key === "dht_crawler" && !started) {
    return dht && dht.active > 0 ? "crawler_off_nodes" : "crawler_off";
  }
  // The trim worker runs whenever it is in the worker list, but only removes
  // anything while db_trim.enabled is on; say so, or "Running" reads as trimming.
  if (key === "db_trim" && started && trimEnabled === false) {
    return "trim_idle";
  }
  return null;
}

@Component({
  selector: "app-health-summary",
  standalone: false,
  templateUrl: "./health-summary.component.html",
  styleUrl: "./health-summary.component.scss",
})
export class HealthSummaryComponent implements OnInit {
  health = inject(HealthService);
  private http = inject(HttpClient);
  private settings = inject(SettingsService);
  private destroyRef = inject(DestroyRef);

  readonly dht = signal<DhtWhere | null>(null);
  readonly trimEnabled = signal<boolean | null>(null);
  readonly checkDetail = checkDetail;
  readonly workerDetail = workerDetail;

  ngOnInit(): void {
    this.settings
      .load()
      .pipe(
        catchError(() => of(null)),
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe((tree) => {
        const f = tree?.fields.find((x) => x.path === "db_trim.enabled");
        if (f && typeof f.value === "boolean") this.trimEnabled.set(f.value);
      });
    timer(0, 15_000)
      .pipe(
        switchMap(() =>
          this.http
            .get<NodesReply>("/api/dht-nodes")
            .pipe(catchError(() => of(null))),
        ),
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe((r) => {
        if (r) this.dht.set(dhtWhere(r));
      });
  }
}
