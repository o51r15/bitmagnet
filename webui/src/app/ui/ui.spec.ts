import { Component } from "@angular/core";
import { TestBed } from "@angular/core/testing";
import { healthTone } from "../overview/overview.component";
import { UI } from "./index";

@Component({
  imports: [...UI],
  template: `
    <app-page-header title="Sources" subtitle="Where torrents come from">
      <button id="act">Refresh</button>
    </app-page-header>
    <app-section-card title="Card" icon="hub" tone="ok" flush>
      <span card-actions id="head-act">x</span>
      <p id="body">body</p>
    </app-section-card>
    <app-status-chip tone="danger" dot>Failed</app-status-chip>
    <app-state kind="error" title="Could not load" message="Try again">
      <button id="retry">Retry</button>
    </app-state>
    <app-state kind="loading" />
  `,
})
class HostComponent {}

describe("shared UI blocks", () => {
  let el: HTMLElement;

  beforeEach(() => {
    const f = TestBed.createComponent(HostComponent);
    f.detectChanges();
    el = f.nativeElement as HTMLElement;
  });

  it("page header shows title, subtitle and projected actions", () => {
    expect(el.querySelector(".bm-page-title")?.textContent).toContain(
      "Sources",
    );
    expect(el.querySelector(".bm-page-sub")?.textContent).toContain(
      "Where torrents",
    );
    expect(el.querySelector("app-page-header #act")).not.toBeNull();
  });

  it("section card renders header, actions slot, body and flush", () => {
    const card = el.querySelector("app-section-card .bm-card");
    expect(card?.classList.contains("bm-card-flush")).toBeTrue();
    expect(el.querySelector(".bm-card-head #head-act")).not.toBeNull();
    expect(el.querySelector(".bm-card #body")).not.toBeNull();
    expect(el.querySelector(".bm-tone-ok")).not.toBeNull();
  });

  it("status chip uses the tone and shows a dot", () => {
    const chip = el.querySelector("app-status-chip .bm-badge");
    expect(chip?.classList.contains("bm-badge-danger")).toBeTrue();
    expect(chip?.querySelector(".bm-dot-danger")).not.toBeNull();
    expect(chip?.textContent).toContain("Failed");
  });

  it("error state is announced and keeps its actions", () => {
    const err = el.querySelector("app-state .bm-empty.error");
    expect(err?.getAttribute("role")).toBe("alert");
    expect(err?.textContent).toContain("Could not load");
    expect(err?.querySelector("#retry")).not.toBeNull();
  });

  it("loading state shows placeholders", () => {
    expect(el.querySelectorAll("app-state .bm-skeleton").length).toBe(3);
  });
});

describe("healthTone", () => {
  it("maps health statuses to banner tones", () => {
    expect(healthTone("up")).toBe("ok");
    expect(healthTone("degraded")).toBe("warn");
    expect(healthTone("down")).toBe("danger");
    expect(healthTone("error")).toBe("danger");
    expect(healthTone(undefined)).toBe("info");
  });
});
