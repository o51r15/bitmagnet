import { DhtNode } from "../settings/dht-nodes-panel.component";
import { dhtAttention, dhtCard } from "./overview.component";

function node(name: string, o: Partial<DhtNode> = {}): DhtNode {
  return {
    id: 1,
    name,
    tokenHint: "abcd",
    paused: false,
    scalingFactor: null,
    scalingFactorInUse: 1,
    followsDefault: true,
    version: "",
    lastAddress: "",
    lastSeenAt: null,
    online: true,
    torrentsLastHour: 0,
    stats: {},
    torrentsTotal: 0,
    scrapesTotal: 0,
    ...o,
  };
}

describe("Overview DHT", () => {
  it("counts online nodes among those not paused", () => {
    const d = dhtCard({
      localCrawler: false,
      nodes: [
        node("a"),
        node("b", { online: false }),
        node("c", { paused: true, online: false }),
      ],
    });
    expect(d).toEqual({ online: 1, active: 2, hint: "nodes_only" });
  });

  it("says where crawling happens", () => {
    expect(dhtCard({ localCrawler: true, nodes: [] }).hint).toBe("local_only");
    expect(dhtCard({ localCrawler: true, nodes: [node("a")] }).hint).toBe(
      "local_and_nodes",
    );
    expect(dhtCard({ localCrawler: false, nodes: [] }).hint).toBe("none");
  });

  it("flags offline nodes and full buffers, not paused ones", () => {
    const a = dhtAttention([
      node("off", { online: false }),
      node("full", { stats: { metaInfoPaused: true } }),
      node("paused", { paused: true, online: false }),
      node("fine"),
    ]);
    expect(a.map((x) => [x.key, x.params?.["name"]])).toEqual([
      ["dht_node_offline", "off"],
      ["dht_node_buffer_full", "full"],
    ]);
  });
});
