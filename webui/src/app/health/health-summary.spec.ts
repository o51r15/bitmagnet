import {
  checkDetail,
  dhtWhere,
  workerDetail,
} from "./health-summary.component";

describe("Health summary wording", () => {
  const nodesOnly = dhtWhere({
    localCrawler: false,
    nodes: [
      { paused: false, online: true },
      { paused: false, online: false },
      { paused: true, online: false },
    ],
  });

  it("says where DHT crawling happens", () => {
    expect(checkDetail("dht", "up", nodesOnly)).toEqual({
      key: "dht_nodes",
      params: { online: 1, active: 2 },
    });
    expect(
      checkDetail("dht", "up", { local: true, active: 0, online: 0 })?.key,
    ).toBe("dht_here");
    expect(
      checkDetail("dht", "up", { local: true, active: 1, online: 1 })?.key,
    ).toBe("dht_both");
    expect(
      checkDetail("dht", "inactive", { local: false, active: 0, online: 0 })
        ?.key,
    ).toBe("dht_none");
  });

  it("explains off and pending checks", () => {
    expect(checkDetail("storage", "inactive", null)?.key).toBe("storage_off");
    expect(checkDetail("storage", "unknown", null)?.key).toBe("checking");
    expect(checkDetail("postgres", "up", null)?.key).toBe("postgres_up");
  });

  it("explains a crawler that is off because nodes crawl", () => {
    expect(workerDetail("dht_crawler", false, nodesOnly)).toBe(
      "crawler_off_nodes",
    );
    expect(
      workerDetail("dht_crawler", false, {
        local: false,
        active: 0,
        online: 0,
      }),
    ).toBe("crawler_off");
    expect(workerDetail("dht_crawler", true, nodesOnly)).toBeNull();
    expect(workerDetail("queue_server", false, nodesOnly)).toBeNull();
  });

  it("says the trim worker is idle while trimming is turned off", () => {
    expect(workerDetail("db_trim", true, null, false)).toBe("trim_idle");
    expect(workerDetail("db_trim", true, null, true)).toBeNull();
    expect(workerDetail("db_trim", true, null, null)).toBeNull(); // setting not loaded
    expect(workerDetail("db_trim", false, null, false)).toBeNull();
  });
});
