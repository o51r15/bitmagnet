import { ComponentFixture, TestBed } from "@angular/core/testing";
import { provideNoopAnimations } from "@angular/platform-browser/animations";
import { provideRouter } from "@angular/router";
import { TranslocoTestingModule } from "@jsverse/transloco";
import { ProwlarrIndexersComponent } from "./prowlarr-indexers.component";
import { IndexerSelection, IndexerView } from "./prowlarr.service";

function indexer(id: number, patch: Partial<IndexerView> = {}): IndexerView {
  return {
    id,
    name: `Indexer ${id}`,
    protocol: "torrent",
    privacy: "public",
    enabledInProwlarr: true,
    categories: [
      { id: 2000, name: "Movies" },
      { id: 5000, name: "TV" },
    ],
    selected: false,
    intervalSecs: 3600,
    selectedCategories: [],
    compat: { status: "compatible" },
    testing: false,
    crawling: false,
    torrentCount: 0,
    ...patch,
  };
}

describe("ProwlarrIndexersComponent", () => {
  let fixture: ComponentFixture<ProwlarrIndexersComponent>;
  let c: ProwlarrIndexersComponent;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [
        ProwlarrIndexersComponent,
        TranslocoTestingModule.forRoot({ langs: { en: {} } }),
      ],
      providers: [provideNoopAnimations(), provideRouter([])],
    }).compileComponents();
    fixture = TestBed.createComponent(ProwlarrIndexersComponent);
    c = fixture.componentInstance;
    fixture.componentRef.setInput("indexers", [
      indexer(1),
      indexer(2, { compat: { status: "untested" } }),
      indexer(3, { compat: { status: "no_hashes" } }),
    ]);
    fixture.detectChanges();
  });

  it("groups by compatibility", () => {
    const g = c.grouped();
    expect(g.compatible.map((i) => i.id)).toEqual([1]);
    expect(g.untested.map((i) => i.id)).toEqual([2]);
    expect(g.incompatible.map((i) => i.id)).toEqual([3]);
  });

  it("tracks edits and forgets them when reverted", () => {
    const i = c.indexers()[0];
    c.toggleSelected(i, true);
    expect(c.dirty()).toBeTrue();
    c.toggleSelected(i, false);
    expect(c.dirty()).toBeFalse();
  });

  it("treats no categories as all and collapses back to all", () => {
    const i = c.indexers()[0];
    expect(c.categoryChecked(i, 2000)).toBeTrue();
    c.toggleCategory(i, 5000, false);
    expect(c.state(i).categories).toEqual([2000]);
    c.toggleCategory(i, 5000, true);
    expect(c.state(i).categories).toEqual([]);
    expect(c.dirty()).toBeFalse();
  });

  it("emits only changed indexers on save", () => {
    let emitted: IndexerSelection[] = [];
    c.saveRequested.subscribe((s) => (emitted = s));
    c.toggleSelected(c.indexers()[1], true);
    c.setInterval(c.indexers()[1], 1800);
    c.save();
    expect(emitted).toEqual([
      { id: 2, selected: true, intervalSecs: 1800, categories: [] },
    ]);
  });

  it("does not offer unusable indexers for selection", () => {
    expect(c.selectable(c.indexers()[2])).toBeFalse();
    expect(c.selectable(c.indexers()[1])).toBeTrue();
  });

  describe("can't be used group", () => {
    beforeEach(() => {
      localStorage.removeItem("bitmagnet-prowlarr-show");
      c.shown.set(new Set());
      fixture.componentRef.setInput("indexers", [
        indexer(3, { compat: { status: "no_hashes" } }),
        indexer(4, { compat: { status: "disabled" } }),
        indexer(5, { protocol: "usenet", compat: { status: "usenet" } }),
        indexer(6, { compat: { status: "self" } }),
      ]);
      fixture.detectChanges();
    });

    afterEach(() => localStorage.removeItem("bitmagnet-prowlarr-show"));

    it("hides Usenet and incompatible by default, always shows the rest", () => {
      expect(c.visible().incompatible.map((i) => i.id)).toEqual([3, 4]);
      expect(c.hiddenCounts()).toEqual({ usenet: 1, self: 1 });
    });

    it("shows a hidden kind when ticked and remembers it", () => {
      c.setShown("usenet", true);
      expect(c.visible().incompatible.map((i) => i.id)).toEqual([3, 4, 5]);
      expect(localStorage.getItem("bitmagnet-prowlarr-show")).toBe(
        '["usenet"]',
      );
      c.setShown("self", true);
      expect(c.visible().incompatible.length).toBe(4);
    });

    it("offers a retest for no-hashes and disabled only", () => {
      const byId = (id: number) => c.indexers().find((i) => i.id === id)!;
      expect(c.canTest(byId(3))).toBeTrue();
      expect(c.canTest(byId(4))).toBeTrue();
      expect(c.canTest(byId(5))).toBeFalse();
      expect(c.canTest(byId(6))).toBeFalse();
      c.setShown("usenet", true);
      expect(c.retestIds()).toEqual([3, 4]);
    });

    it("retest these emits the visible retestable ids", () => {
      let emitted: number[] = [];
      c.testRequested.subscribe((ids) => (emitted = ids));
      const btn = (fixture.nativeElement as HTMLElement).querySelector(
        "button.group-action",
      ) as HTMLButtonElement;
      btn.click();
      expect(emitted).toEqual([3, 4]);
    });
  });
});
