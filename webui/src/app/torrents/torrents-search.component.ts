import {
  ChangeDetectionStrategy,
  Component,
  HostListener,
  inject,
  OnDestroy,
  OnInit,
  signal,
} from "@angular/core";
import { toSignal } from "@angular/core/rxjs-interop";
import { ActivatedRoute, Params, Router } from "@angular/router";
import {
  BehaviorSubject,
  combineLatest,
  combineLatestWith,
  Observable,
  Subscription,
} from "rxjs";
import { map } from "rxjs/operators";
import { TranslocoService } from "@jsverse/transloco";
import { FormControl } from "@angular/forms";
import { SelectionModel } from "@angular/cdk/collections";
import { Apollo } from "apollo-angular";
import { ErrorsService } from "../errors/errors.service";
import { GraphQLModule } from "../graphql/graphql.module";
import { PaginatorComponent } from "../paginator/paginator.component";
import { BreakpointsService } from "../layout/breakpoints.service";
import * as generated from "../graphql/generated";
import { intParam, stringListParam, stringParam } from "../util/query-string";
import { AppModule } from "../app.module";
import { DocumentTitleComponent } from "../layout/document-title.component";
import { IntEstimatePipe } from "../pipes/int-estimate.pipe";
import { StateComponent } from "../ui";
import { TorrentsBulkActionsComponent } from "./torrents-bulk-actions.component";
import { TorrentContentComponent } from "./torrent-content.component";
import { contentTypeList, contentTypeMap } from "./content-types";
import {
  allColumns,
  compactColumns,
  TorrentsTableComponent,
} from "./torrents-table.component";
import {
  emptyResult,
  TorrentsSearchDatasource,
} from "./torrents-search.datasource";
import {
  ContentTypeSelection,
  defaultOrderBy,
  FacetInfo,
  facets,
  inactiveFacet,
  isDefaultOrdering,
  orderByOptions,
  OrderBySelection,
  TorrentSearchControls,
  TorrentSelection,
  TorrentsSearchController,
  TorrentTab,
  torrentTabNames,
  TorrentTabSelection,
} from "./torrents-search.controller";

@Component({
  selector: "app-torrents-search",
  templateUrl: "./torrents-search.component.html",
  styleUrl: "./torrents-search.component.scss",
  imports: [
    AppModule,
    DocumentTitleComponent,
    GraphQLModule,
    PaginatorComponent,
    TorrentsBulkActionsComponent,
    TorrentsTableComponent,
    TorrentContentComponent,
    StateComponent,
    IntEstimatePipe,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TorrentsSearchComponent implements OnInit, OnDestroy {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private apollo = inject(Apollo);
  private errorsService = inject(ErrorsService);
  private transloco = inject(TranslocoService);
  breakpoints = inject(BreakpointsService);

  dataSource: TorrentsSearchDatasource;

  controller: TorrentsSearchController;

  controls = initControls;

  contentTypes = contentTypeList;
  orderByOptions = orderByOptions;

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  facets$: Observable<FacetInfo<any, any>[]>;

  allColumns = allColumns;
  compactColumns = compactColumns;

  queryString = new FormControl("");

  result = emptyResult;

  multiSelection = new SelectionModel<string>(true, []);

  private selectedItemsSubject = new BehaviorSubject<
    generated.TorrentContent[]
  >([]);
  selectedItems$ = this.selectedItemsSubject.asObservable();
  selectedCount = toSignal(this.selectedItems$.pipe(map((l) => l.length)), {
    initialValue: 0,
  });

  /** Filter column (desktop) / sheet (phone). Open by default on wide screens. */
  filtersOpen = signal(mediaMatches("(min-width: 1000px)"));
  /** Wide screens show the torrent detail in a side panel, not inline. */
  sidePanel = signal(mediaMatches("(min-width: 1280px)"));
  /** Facets show this many options until "Show more". */
  facetLimit = 8;
  expandedFacets = signal<ReadonlySet<string>>(new Set());
  /** How long the last search took, for the result line. */
  elapsedMs = signal<number | null>(null);

  selectedItem$: Observable<generated.TorrentContent | null>;

  private subscriptions = Array<Subscription>();
  private wideQuery = matchMediaOrNull("(min-width: 1280px)");
  private onWideChange = (e: MediaQueryListEvent) =>
    this.sidePanel.set(e.matches);

  constructor() {
    this.controller = new TorrentsSearchController(this.controls);
    this.dataSource = new TorrentsSearchDatasource(
      this.apollo,
      this.errorsService,
      this.controller.params$,
    );
    this.subscriptions.push(
      this.controller.controls$.subscribe((ctrl) => {
        this.controls = ctrl;
      }),
    );
    this.facets$ = this.controller.controls$.pipe(
      combineLatestWith(this.dataSource.result$),
      map(([controls, result]) =>
        facets.map((f) => ({
          ...f,
          ...f.extractInput(controls.facets),
          relevant:
            !f.contentTypes ||
            !!(
              controls.contentType &&
              controls.contentType !== "null" &&
              f.contentTypes.includes(controls.contentType)
            ),
          aggregations: f
            .extractAggregations(result.aggregations)
            .map((agg) => ({
              ...agg,
              label: f.resolveLabel(agg, this.transloco),
            })),
        })),
      ),
    );
    this.subscriptions.push(
      this.dataSource.result$.subscribe((result) => {
        this.result = result;
        const infoHashes = new Set(
          result.items.map(({ infoHash }) => infoHash),
        );
        this.multiSelection.deselect(
          ...this.multiSelection.selected.filter(
            (infoHash) => !infoHashes.has(infoHash),
          ),
        );
      }),
    );
  }

  ngOnInit(): void {
    this.selectedItem$ = combineLatest([
      this.controller.selection$,
      this.dataSource.items$,
    ]).pipe(
      map(([sel, items]) =>
        sel ? (items.find((i) => i.infoHash === sel.infoHash) ?? null) : null,
      ),
    );
    this.wideQuery?.addEventListener("change", this.onWideChange);
    let started: number | null = null;
    this.subscriptions.push(
      this.dataSource.loading$.subscribe((loading) => {
        if (loading) {
          started = performance.now();
        } else if (started !== null) {
          this.elapsedMs.set(Math.round(performance.now() - started));
          started = null;
        }
      }),
    );
    this.subscriptions.push(
      this.route.queryParams.subscribe((params) => {
        this.queryString.setValue(stringParam(params, "query") ?? null);
        this.controller.update(() => paramsToControls(params));
      }),
      this.controller.controls$.subscribe((ctrl) => {
        void this.router.navigate([], {
          relativeTo: this.route,
          queryParams: controlsToParams(ctrl),
          queryParamsHandling: "replace",
        });
      }),
      this.multiSelection.changed.subscribe((selection) => {
        const infoHashes = new Set(selection.source.selected);
        this.selectedItemsSubject.next(
          this.result.items.filter((i) => infoHashes.has(i.infoHash)),
        );
      }),
    );
  }

  ngOnDestroy() {
    this.subscriptions.forEach((subscription) => subscription.unsubscribe());
    this.subscriptions = new Array<Subscription>();
    this.wideQuery?.removeEventListener("change", this.onWideChange);
  }

  toggleFacetExpanded(key: string): void {
    this.expandedFacets.update((s) => {
      const n = new Set(s);
      if (n.has(key)) {
        n.delete(key);
      } else {
        n.add(key);
      }
      return n;
    });
  }

  /** Number of active filters (content type plus facet values), for the toggle badge. */
  activeFilterCount(): number {
    const c = this.controls;
    let n = c.contentType !== null ? 1 : 0;
    for (const f of facets) {
      n += f.extractInput(c.facets).filter?.length ?? 0;
    }
    return n;
  }

  /** Removable chips for every active filter. */
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  activeChips(list: FacetInfo<any, any>[] | null): FilterChip[] {
    const chips: FilterChip[] = [];
    const ct = this.controls.contentType;
    if (ct !== null) {
      chips.push({
        id: "content_type",
        label: this.transloco.translate("content_types.plural." + ct),
        remove: () => this.controller.selectContentType(null),
      });
    }
    for (const f of list ?? []) {
      for (const value of (f.filter as string[] | undefined) ?? []) {
        const agg = f.aggregations.find((a) => a.value === value);
        chips.push({
          id: `${f.key}:${value}`,
          label: `${this.transloco.translate("facets." + f.key)}: ${agg?.label ?? value}`,
          remove: () => this.controller.deactivateFilter(f, value),
        });
      }
    }
    return chips;
  }

  /** Remove the content type and every facet filter in one step. */
  clearFilters(): void {
    this.controller.update((ctrl) => ({
      ...ctrl,
      page: 1,
      contentType: null,
      facets: facets.reduce<TorrentSearchControls["facets"]>(
        (acc, f) =>
          f.patchInput(acc, { ...f.extractInput(acc), filter: undefined }),
        ctrl.facets,
      ),
    }));
  }

  closeDetail(): void {
    this.controller.update((ctrl) => ({ ...ctrl, selectedTorrent: undefined }));
  }

  @HostListener("document:keydown.escape")
  onEscape(): void {
    if (this.sidePanel() && this.controls.selectedTorrent) {
      this.closeDetail();
    } else if (this.filtersOpen() && !mediaMatches("(min-width: 1000px)")) {
      this.filtersOpen.set(false);
    }
  }
}

interface FilterChip {
  id: string;
  label: string;
  remove: () => void;
}

function matchMediaOrNull(q: string): MediaQueryList | null {
  return typeof window !== "undefined" && window.matchMedia
    ? window.matchMedia(q)
    : null;
}

function mediaMatches(q: string): boolean {
  return matchMediaOrNull(q)?.matches ?? true;
}

const defaultLimit = 20;

const initControls: TorrentSearchControls = {
  page: 1,
  limit: defaultLimit,
  contentType: null,
  orderBy: defaultOrderBy,
  facets: {
    genre: inactiveFacet,
    language: inactiveFacet,
    fileType: inactiveFacet,
    torrentSource: inactiveFacet,
    torrentTag: inactiveFacet,
    videoResolution: inactiveFacet,
    videoSource: inactiveFacet,
  },
};

const paramsToControls = (params: Params): TorrentSearchControls => {
  const queryString = stringParam(params, "query");
  const activeFacets = stringListParam(params, "facets");
  let selectedTorrent: TorrentSelection | undefined;
  const selectedTorrentParam = stringParam(params, "torrent");
  if (selectedTorrentParam) {
    let torrentTabSelection: TorrentTabSelection;
    const strTab = stringParam(params, "tab");
    if (torrentTabNames.includes(strTab as TorrentTab)) {
      torrentTabSelection = strTab as TorrentTab;
    }
    selectedTorrent = {
      infoHash: selectedTorrentParam,
      tab: torrentTabSelection,
    };
  }
  return {
    queryString,
    orderBy: orderByParam(params, !!queryString),
    contentType: contentTypeParam(params),
    limit: intParam(params, "limit") ?? defaultLimit,
    page: intParam(params, "page") ?? 1,
    selectedTorrent,
    facets: facets.reduce<TorrentSearchControls["facets"]>((acc, facet) => {
      const active = activeFacets?.includes(facet.key) ?? false;
      const filter = stringListParam(params, facet.key);
      return facet.patchInput(acc, {
        active,
        filter,
      });
    }, initControls.facets),
  };
};

const controlsToParams = (ctrl: TorrentSearchControls): Params => {
  let page: number | undefined = ctrl.page;
  let limit: number | undefined = ctrl.limit;
  if (page === 1) {
    page = undefined;
  }
  if (limit === defaultLimit) {
    limit = undefined;
  }
  const orderBy = isDefaultOrdering(ctrl) ? undefined : ctrl.orderBy;
  let desc: string | undefined;
  if (orderBy) {
    desc = orderBy.descending ? "1" : "0";
  }
  return {
    query: ctrl.queryString ? encodeURIComponent(ctrl.queryString) : undefined,
    page,
    limit,
    content_type: ctrl.contentType,
    order: orderBy?.field,
    desc,
    ...(ctrl.selectedTorrent
      ? {
          torrent: ctrl.selectedTorrent.infoHash,
          tab: ctrl.selectedTorrent.tab ?? undefined,
        }
      : {}),
    ...flattenFacets(ctrl.facets),
  };
};

const contentTypeParam = (params: Params): ContentTypeSelection => {
  const str = stringParam(params, "content_type");
  return str && str in contentTypeMap ? (str as ContentTypeSelection) : null;
};

const orderByParam = (params: Params, hasQuery: boolean): OrderBySelection => {
  let desc: boolean | null = null;
  const strDesc = stringParam(params, "desc");
  if (strDesc === "1") {
    desc = true;
  } else if (strDesc === "0") {
    desc = false;
  }
  const field = stringParam(params, "order");
  for (const opt of orderByOptions) {
    if (opt.field === field) {
      return {
        field,
        descending: desc ?? opt.descending,
      };
    }
  }
  return {
    field: hasQuery ? "relevance" : "published_at",
    descending: desc ?? true,
  };
};

const flattenFacets = (
  ctrl: TorrentSearchControls["facets"],
): Record<string, unknown> => {
  const [activeFacets, filters] = facets.reduce<
    [string[], Record<string, string[]>]
  >(
    (acc, f) => {
      const input = f.extractInput(ctrl);
      if (input.active) {
        return [
          [...acc[0], f.key],
          input.filter
            ? {
                ...acc[1],
                [f.key]: input.filter,
              }
            : acc[1],
        ];
      } else {
        return acc;
      }
    },
    [[], {}],
  );
  return {
    facets: activeFacets.length ? activeFacets.join(",") : undefined,
    ...Object.fromEntries(
      Object.entries(filters).map(([k, values]) => [
        k,
        encodeURIComponent(values.join(",")),
      ]),
    ),
  };
};
