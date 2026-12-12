import {
  composeFile,
  guessMainUrl,
  lanSubnet,
  outboundSubnets,
  tokenPlaceholder,
} from "./dht-node-compose";

describe("DHT node compose generator", () => {
  it("finds the LAN around a private main address", () => {
    expect(lanSubnet("http://192.168.1.192:3335")).toBe("192.168.1.0/24");
    expect(lanSubnet("http://10.0.5.7:3333")).toBe("10.0.5.0/24");
    expect(lanSubnet("http://172.20.1.2:3333")).toBe("172.20.1.0/24");
    expect(lanSubnet("http://100.70.1.2:3333")).toBeNull();
    expect(lanSubnet("http://main.lan:3333")).toBeNull();
    expect(lanSubnet("not a url")).toBeNull();
  });

  it("always lets Tailscale through the VPN", () => {
    expect(outboundSubnets("http://192.168.1.192:3333")).toEqual([
      "192.168.1.0/24",
      "100.64.0.0/10",
    ]);
    expect(outboundSubnets("http://100.70.1.2:3333")).toEqual([
      "100.64.0.0/10",
    ]);
  });

  it("builds a plain node with the token and published DHT port", () => {
    const y = composeFile({
      variant: "plain",
      mainUrl: "http://192.168.1.192:3333/",
      token: "bmn_abc",
    });
    expect(y).toContain('command: ["dht-node"]');
    expect(y).toContain('MAIN_URL: "http://192.168.1.192:3333"');
    expect(y).toContain('NODE_TOKEN: "bmn_abc"');
    expect(y).toContain('"3334:3334/udp"');
    expect(y).not.toContain("gluetun");
  });

  it("puts the gluetun variant's node on the VPN's network", () => {
    const y = composeFile({
      variant: "gluetun",
      mainUrl: "http://192.168.1.192:3333",
      token: "",
    });
    expect(y).toContain('network_mode: "service:gluetun"');
    expect(y).toContain(
      'FIREWALL_OUTBOUND_SUBNETS: "192.168.1.0/24,100.64.0.0/10"',
    );
    expect(y).toContain(tokenPlaceholder);
    // the node publishes no ports of its own behind the VPN
    expect(y).not.toContain("/udp");
    // the forwarded port reaches the node through gluetun's shared folder
    expect(y).toContain("- gluetun_data:/tmp/gluetun\n");
    expect(y).toContain("- gluetun_data:/tmp/gluetun:ro");
    expect(y).toContain(
      '# DHT_SERVER_PORT_FILE: "/tmp/gluetun/forwarded_port"',
    );
    expect(y).not.toContain("FIREWALL_VPN_INPUT_PORTS");
  });

  it("guesses the main URL from the page", () => {
    expect(guessMainUrl("http://192.168.1.192:3335")).toBe(
      "http://192.168.1.192:3335",
    );
    expect(guessMainUrl("")).toBe("http://192.168.1.10:3333");
  });
});
