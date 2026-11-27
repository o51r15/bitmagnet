import {
  ComponentFixture,
  discardPeriodicTasks,
  fakeAsync,
  TestBed,
  tick,
} from "@angular/core/testing";
import { provideHttpClient } from "@angular/common/http";
import {
  HttpTestingController,
  provideHttpClientTesting,
} from "@angular/common/http/testing";
import { provideNoopAnimations } from "@angular/platform-browser/animations";
import { Injectable } from "@angular/core";
import {
  provideTransloco,
  Translation,
  TranslocoLoader,
} from "@jsverse/transloco";
import { of } from "rxjs";
import translations from "../i18n/translations";
import { IngestStatusComponent } from "./ingest-status.component";

@Injectable()
class StaticEnLoader implements TranslocoLoader {
  getTranslation() {
    return of(translations.en as Translation);
  }
}

describe("IngestStatusComponent", () => {
  let fixture: ComponentFixture<IngestStatusComponent>;
  let http: HttpTestingController;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IngestStatusComponent],
      providers: [
        provideHttpClient(),
        provideHttpClientTesting(),
        provideNoopAnimations(),
        // Real English strings, so the test checks what users read.
        provideTransloco({
          config: {
            availableLangs: ["en"],
            defaultLang: "en",
            missingHandler: { logMissingKey: false },
          },
          loader: StaticEnLoader,
        }),
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(IngestStatusComponent);
    http = TestBed.inject(HttpTestingController);
  });

  it("lists sources and marks idle ones", fakeAsync(() => {
    fixture.detectChanges();
    tick(0);
    http.expectOne("/api/status/ingest").flush({
      sources: [
        {
          source: "dht",
          name: "DHT",
          lastAddedAt: new Date().toISOString(),
          added24h: 1200,
          added7d: 9000,
        },
        {
          source: "import-x",
          name: "import-x",
          lastAddedAt: null,
          added24h: 0,
          added7d: 0,
        },
      ],
    });
    fixture.detectChanges();

    const el = fixture.nativeElement as HTMLElement;
    const rows = el.querySelectorAll("tbody tr");
    expect(rows.length).toBe(2);
    expect(rows[0].textContent).toContain("DHT");
    expect(rows[0].textContent).toContain("1,200");
    expect(rows[1].classList).toContain("idle");
    expect(rows[1].textContent).toContain("nothing in 7 days");
    discardPeriodicTasks();
  }));

  it("shows a message when the endpoint fails", fakeAsync(() => {
    fixture.detectChanges();
    tick(0);
    http
      .expectOne("/api/status/ingest")
      .flush("boom", { status: 503, statusText: "Unavailable" });
    fixture.detectChanges();

    expect((fixture.nativeElement as HTMLElement).textContent).toContain(
      "unavailable",
    );
    discardPeriodicTasks();
  }));

  it("polls again after 30 seconds", fakeAsync(() => {
    fixture.detectChanges();
    tick(0);
    http.expectOne("/api/status/ingest").flush({ sources: [] });
    tick(30_000);
    http.expectOne("/api/status/ingest").flush({ sources: [] });
    discardPeriodicTasks();
  }));
});
