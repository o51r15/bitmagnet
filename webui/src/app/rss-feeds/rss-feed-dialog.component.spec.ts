import { TestBed } from "@angular/core/testing";
import { MAT_DIALOG_DATA, MatDialogRef } from "@angular/material/dialog";
import { of } from "rxjs";
import { SettingsService } from "../settings/settings.service";
import {
  FeedSetting,
  RssFeedDialogComponent,
} from "./rss-feed-dialog.component";

const td: FeedSetting = {
  name: "torrentdownloads-rss",
  url: "https://td.example/rss.xml",
  enabled: true,
  interval: "30m",
};
const foss: FeedSetting = {
  name: "foss",
  url: "https://foss.example/rss",
  enabled: true,
  interval: "15m",
};

/** A dialog opened from a stale page (it only knows td) while the stored list also has foss. */
function setup(
  feed: FeedSetting | undefined,
  stale: FeedSetting[],
  stored: FeedSetting[],
) {
  const applied: FeedSetting[][] = [];
  const settings = {
    load: () =>
      of({
        fields: [{ path: "rss.feeds", value: stored }],
        restartPending: [],
        yamlKeyCount: 0,
      }),
    apply: (ch: { set: Record<string, FeedSetting[]> }) => {
      applied.push(ch.set["rss.feeds"]);
      return of({ restartRequired: [] });
    },
  };
  TestBed.configureTestingModule({
    providers: [
      { provide: SettingsService, useValue: settings },
      { provide: MatDialogRef, useValue: { close: () => undefined } },
      { provide: MAT_DIALOG_DATA, useValue: { feed, all: stale } },
    ],
  });
  const dialog = TestBed.runInInjectionContext(
    () => new RssFeedDialogComponent(),
  );
  return { dialog, applied };
}

describe("RssFeedDialogComponent", () => {
  it("editing from a stale page keeps feeds added elsewhere", async () => {
    const { dialog, applied } = setup(td, [td], [td, foss]);
    dialog.form.controls.interval.setValue("24h");
    await dialog.save();
    expect(applied.length).toBe(1);
    expect(applied[0].map((f) => f.name)).toEqual([
      "torrentdownloads-rss",
      "foss",
    ]);
    expect(applied[0][0].interval).toBe("24h");
  });

  it("adding appends to the stored list, not the stale one", async () => {
    const extra: FeedSetting = { ...foss, name: "linux-isos" };
    const { dialog, applied } = setup(undefined, [td], [td, foss]);
    dialog.form.setValue({
      name: extra.name,
      url: extra.url,
      enabled: true,
      interval: "15m",
    });
    await dialog.save();
    expect(applied[0].map((f) => f.name)).toEqual([
      "torrentdownloads-rss",
      "foss",
      "linux-isos",
    ]);
  });

  it("removing drops only that feed from the stored list", async () => {
    const { dialog, applied } = setup(td, [td], [td, foss]);
    await dialog.remove();
    expect(applied[0].map((f) => f.name)).toEqual(["foss"]);
  });

  it("refuses to add a name that was added elsewhere meanwhile", async () => {
    const { dialog, applied } = setup(undefined, [td], [td, foss]);
    dialog.form.setValue({
      name: "foss",
      url: foss.url,
      enabled: true,
      interval: "15m",
    });
    await dialog.save();
    expect(applied.length).toBe(0);
    expect(dialog.error()).toContain("foss");
  });
});
