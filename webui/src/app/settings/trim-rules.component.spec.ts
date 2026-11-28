import { sourceChoices, sourceLabel } from "./trim-rules.component";

describe("trim rule sources", () => {
  const all = [
    { key: "dht", name: "DHT" },
    { key: "prowlarr-20", name: "Prowlarr: 1337x" },
    { key: "rss-demo", name: "rss-demo" },
  ];

  it("labels a source by name and key, or key alone when they match", () => {
    expect(sourceLabel(all[1])).toBe("Prowlarr: 1337x (prowlarr-20)");
    expect(sourceLabel(all[0])).toBe("dht");
    expect(sourceLabel(all[2])).toBe("rss-demo");
  });

  it("offers sources not used by other rows, keeping the row's own", () => {
    const rows = [
      { source: "dht" },
      { source: "prowlarr-20" },
      { source: "default" },
    ];
    expect(sourceChoices(all, rows, 0).map((s) => s.key)).toEqual([
      "dht",
      "rss-demo",
    ]);
  });

  it("keeps a value the database no longer has, flagged", () => {
    const rows = [{ source: "gone-source" }];
    const choices = sourceChoices(all, rows, 0);
    expect(choices[0]).toEqual({
      key: "gone-source",
      name: "gone-source",
      missing: true,
    });
    expect(choices.length).toBe(4);
  });
});
