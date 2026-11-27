import {
  ChangeDetectionStrategy,
  Component,
  computed,
  effect,
  input,
  output,
  signal,
} from "@angular/core";
import { AppModule } from "../app.module";
import {
  CompatStatus,
  IndexerSelection,
  IndexerView,
  unusableStatuses,
} from "./prowlarr.service";

interface Draft {
  selected: boolean;
  intervalSecs: number;
  categories: number[];
}

export const intervalOptions = [
  15 * 60,
  30 * 60,
  3600,
  3 * 3600,
  6 * 3600,
  12 * 3600,
  24 * 3600,
];

type Group = "compatible" | "untested" | "incompatible";

function groupOf(status: CompatStatus): Group {
  if (status === "compatible") return "compatible";
  if (unusableStatuses.has(status)) return "incompatible";
  return "untested"; // untested, inconclusive, error
}

/**
 * Indexer table grouped by compatibility. Holds unsaved edits locally and
 * emits the full selection on save.
 */
@Component({
  selector: "app-prowlarr-indexers",
  imports: [AppModule],
  templateUrl: "./prowlarr-indexers.component.html",
  styleUrl: "./prowlarr-indexers.component.scss",
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProwlarrIndexersComponent {
  indexers = input.required<IndexerView[]>();
  saving = input(false);
  testRequested = output<number[]>();
  saveRequested = output<IndexerSelection[]>();
  crawlRequested = output<number>();

  readonly intervals = intervalOptions;
  readonly groups: Group[] = ["compatible", "untested", "incompatible"];

  /** Edits not yet saved, keyed by indexer id. */
  drafts = signal<Map<number, Draft>>(new Map());
  expanded = signal<Set<number>>(new Set());

  constructor() {
    // Drop drafts for indexers that disappeared from Prowlarr.
    effect(() => {
      const ids = new Set(this.indexers().map((i) => i.id));
      const d = this.drafts();
      if ([...d.keys()].some((id) => !ids.has(id))) {
        this.drafts.set(new Map([...d].filter(([id]) => ids.has(id))));
      }
    });
  }

  grouped = computed(() => {
    const out: Record<Group, IndexerView[]> = {
      compatible: [],
      untested: [],
      incompatible: [],
    };
    for (const i of this.indexers()) {
      out[groupOf(i.compat.status)].push(i);
    }
    return out;
  });

  testing = computed(() => this.indexers().some((i) => i.testing));
  dirty = computed(() => this.drafts().size > 0);
  selectedCount = computed(
    () => this.indexers().filter((i) => this.state(i).selected).length,
  );

  state(i: IndexerView): Draft {
    return (
      this.drafts().get(i.id) ?? {
        selected: i.selected,
        intervalSecs: i.intervalSecs,
        categories: i.selectedCategories,
      }
    );
  }

  selectable(i: IndexerView): boolean {
    return !unusableStatuses.has(i.compat.status);
  }

  private edit(i: IndexerView, change: Partial<Draft>) {
    const next = { ...this.state(i), ...change };
    const m = new Map(this.drafts());
    const unchanged =
      next.selected === i.selected &&
      next.intervalSecs === i.intervalSecs &&
      sameSet(next.categories, i.selectedCategories);
    if (unchanged) {
      m.delete(i.id);
    } else {
      m.set(i.id, next);
    }
    this.drafts.set(m);
  }

  toggleSelected(i: IndexerView, selected: boolean) {
    this.edit(i, { selected });
  }

  setInterval(i: IndexerView, intervalSecs: number) {
    this.edit(i, { intervalSecs });
  }

  /** No categories chosen means "all". */
  categoryChecked(i: IndexerView, id: number): boolean {
    const cats = this.state(i).categories;
    return cats.length === 0 || cats.includes(id);
  }

  toggleCategory(i: IndexerView, id: number, checked: boolean) {
    const all = (i.categories ?? []).map((c) => c.id);
    let cats = this.state(i).categories;
    if (cats.length === 0) cats = all;
    cats = checked ? [...new Set([...cats, id])] : cats.filter((c) => c !== id);
    // Back to "all" when everything is ticked.
    if (all.every((c) => cats.includes(c))) cats = [];
    this.edit(i, { categories: cats });
  }

  toggleExpanded(id: number) {
    const s = new Set(this.expanded());
    if (s.has(id)) {
      s.delete(id);
    } else {
      s.add(id);
    }
    this.expanded.set(s);
  }

  discard() {
    this.drafts.set(new Map());
  }

  /** Clears drafts once the parent has reloaded after a successful save. */
  markSaved() {
    this.drafts.set(new Map());
  }

  save() {
    const sel: IndexerSelection[] = [];
    for (const [id, d] of this.drafts()) {
      sel.push({
        id,
        selected: d.selected,
        intervalSecs: d.intervalSecs,
        categories: d.categories,
      });
    }
    this.saveRequested.emit(sel);
  }

  /** The standard choices plus the current value if it is non-standard. */
  intervalChoices(i: IndexerView): number[] {
    const cur = this.state(i).intervalSecs;
    return this.intervals.includes(cur)
      ? this.intervals
      : [...this.intervals, cur].sort((a, b) => a - b);
  }

  intervalLabel(secs: number): string {
    return secs < 3600 ? `${secs / 60} min` : `${secs / 3600} h`;
  }
}

function sameSet(a: number[], b: number[]): boolean {
  return a.length === b.length && a.every((x) => b.includes(x));
}
