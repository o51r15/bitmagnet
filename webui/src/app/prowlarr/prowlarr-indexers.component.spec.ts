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
});
