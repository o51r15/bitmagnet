import {
  ChangeDetectionStrategy,
  Component,
  HostListener,
  computed,
  signal,
} from "@angular/core";
import {
  activitySeries,
  jobs,
  queueSeries,
  searchFacets,
  searchResults,
  swatches,
  type MockJob,
} from "./design.mock";

type Page = "search" | "overview" | "system" | "gallery";
type SysTab = "visualize" | "jobs" | "admin";
type Theme = "dark" | "light";
type Accent = "indigo" | "teal";

const STORE_KEY = "bm.design";

function load(): { theme?: Theme; accent?: Accent } {
  try {
    return JSON.parse(localStorage.getItem(STORE_KEY) ?? "{}") as {
      theme?: Theme;
      accent?: Accent;
    };
  } catch {
    return {};
  }
}

/**
 * Phase 5.0 review page: the proposed design system and mock-ups of the main
 * screens, all with sample data. It touches no API and changes no settings.
 */
@Component({
  selector: "app-design",
  templateUrl: "./design.component.html",
  styleUrl: "./design.component.scss",
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DesignComponent {
  readonly theme = signal<Theme>(load().theme ?? "dark");
  readonly accent = signal<Accent>(load().accent ?? "indigo");
  readonly page = signal<Page>("overview");
  readonly sysTab = signal<SysTab>("jobs");
  readonly collapsed = signal(false);
  readonly navOpen = signal(false);

  readonly results = searchResults;
  readonly facets = searchFacets;
  readonly jobs = jobs;
  readonly swatches = swatches;

  readonly selected = signal<ReadonlySet<string>>(new Set());
  readonly activeFacets = signal<ReadonlySet<string>>(new Set(["movie"]));
  readonly jobStatus = signal<string>("all");
  readonly openJob = signal<string | null>("j-48121");
  readonly switchOn = signal(true);

  readonly visibleJobs = computed(() => {
    const s = this.jobStatus();
    return s === "all" ? this.jobs : this.jobs.filter((j) => j.status === s);
  });

  readonly pageTitle = computed(() => {
    switch (this.page()) {
      case "search":
        return ["Search", ""];
      case "overview":
        return ["Overview", ""];
      case "system":
        return ["System", "Queues"];
      default:
        return ["Design", "Building blocks"];
    }
  });

  // ---- charts ------------------------------------------------------------
  readonly chartW = 640;
  readonly chartH = 180;
  readonly activityBars = computed(() => {
    const max = Math.max(...activitySeries.map((d) => d.dht + d.prowlarr));
    const slot = this.chartW / activitySeries.length;
    const bw = slot * 0.56;
    const plot = this.chartH - 28;
    return activitySeries.map((d, i) => {
      const hD = (d.dht / max) * plot;
      const hP = (d.prowlarr / max) * plot;
      const x = i * slot + (slot - bw) / 2;
      return {
        x,
        w: bw,
        yD: this.chartH - 20 - hD,
        hD,
        yP: this.chartH - 20 - hD - hP - 2,
        hP,
        label: d.label,
        lx: x + bw / 2,
      };
    });
  });

  readonly queueLines = computed(() => {
    const keys = ["processed", "pending", "failed"] as const;
    const max = Math.max(...queueSeries.flatMap((d) => keys.map((k) => d[k])));
    const step = this.chartW / (queueSeries.length - 1);
    const y = (v: number) => this.chartH - 20 - (v / max) * (this.chartH - 30);
    return keys.map((k) => {
      const pts = queueSeries.map((d, i) => `${i * step},${y(d[k])}`).join(" ");
      return {
        key: k,
        points: pts,
        area: `0,${this.chartH - 20} ${pts} ${this.chartW},${this.chartH - 20}`,
      };
    });
  });

  readonly gridLines = [0.25, 0.5, 0.75, 1].map(
    (f) => this.chartH - 20 - f * (this.chartH - 30),
  );

  // ---- actions -------------------------------------------------------------
  go(p: Page) {
    this.page.set(p);
    this.navOpen.set(false);
    window.scrollTo({ top: 0 });
  }

  toggleTheme() {
    this.theme.update((t) => (t === "dark" ? "light" : "dark"));
    this.save();
  }

  setAccent(a: Accent) {
    this.accent.set(a);
    this.save();
  }

  toggleRow(id: string) {
    this.selected.update((s) => toggled(s, id));
  }

  toggleAll() {
    this.selected.update((s) =>
      s.size === this.results.length
        ? new Set()
        : new Set(this.results.map((r) => r.id)),
    );
  }

  toggleFacet(key: string) {
    this.activeFacets.update((s) => toggled(s, key));
  }

  toggleJob(j: MockJob) {
    this.openJob.update((o) => (o === j.id ? null : j.id));
  }

  jobTone(status: string): string {
    switch (status) {
      case "processed":
        return "ok";
      case "failed":
        return "danger";
      case "retry":
        return "warn";
      default:
        return "info";
    }
  }

  @HostListener("document:keydown", ["$event"])
  onKey(e: KeyboardEvent) {
    const t = e.target as HTMLElement | null;
    const typing = !!t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA");
    if (e.key === "/" && !typing) {
      e.preventDefault();
      document.getElementById("bm-global-search")?.focus();
    }
  }

  private save() {
    try {
      localStorage.setItem(
        STORE_KEY,
        JSON.stringify({ theme: this.theme(), accent: this.accent() }),
      );
    } catch {
      // Storage unavailable: the choice lasts for this visit only.
    }
  }
}

function toggled(s: ReadonlySet<string>, key: string): ReadonlySet<string> {
  const n = new Set(s);
  if (n.has(key)) {
    n.delete(key);
  } else {
    n.add(key);
  }
  return n;
}
