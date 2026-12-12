/** Builds the docker-compose file for a new remote DHT node. */

export type ComposeVariant = "plain" | "gluetun";

export interface ComposeOptions {
  variant: ComposeVariant;
  /** Address the node uses to reach the main, e.g. http://192.168.1.10:3333 */
  mainUrl: string;
  token: string;
  image?: string;
  /** DHT port, published on the node host (plain) or forwarded by the VPN. */
  dhtPort?: number;
}

export const defaultImage = "ghcr.io/o51r15/bitmagnet:latest";
export const tokenPlaceholder = "paste-the-node-token-here";

/** The Tailscale (CGNAT) range, so a node can reach a main on a tailnet. */
export const tailscaleSubnet = "100.64.0.0/10";

/**
 * The /24 around the main's address when it is a private IPv4 address, so a
 * VPN container lets the node reach the main on the LAN.
 */
export function lanSubnet(mainUrl: string): string | null {
  let host: string;
  try {
    host = new URL(mainUrl).hostname;
  } catch {
    return null;
  }
  const m = /^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/.exec(host);
  if (!m) return null;
  const [a, b] = [Number(m[1]), Number(m[2])];
  const isPrivate =
    a === 10 || (a === 172 && b >= 16 && b <= 31) || (a === 192 && b === 168);
  return isPrivate ? `${m[1]}.${m[2]}.${m[3]}.0/24` : null;
}

/** Subnets the VPN firewall must let through to reach the main. */
export function outboundSubnets(mainUrl: string): string[] {
  const lan = lanSubnet(mainUrl);
  return lan ? [lan, tailscaleSubnet] : [tailscaleSubnet];
}

/** A sensible main URL from the page's own address (DHT nodes talk HTTP). */
export function guessMainUrl(origin: string): string {
  try {
    const u = new URL(origin);
    return `${u.protocol}//${u.host}`;
  } catch {
    return "http://192.168.1.10:3333";
  }
}

function q(v: string): string {
  // YAML double-quoted scalar
  return `"${v.replace(/\\/g, "\\\\").replace(/"/g, '\\"')}"`;
}

export function composeFile(o: ComposeOptions): string {
  const image = o.image ?? defaultImage;
  const port = o.dhtPort ?? 3334;
  const token = o.token || tokenPlaceholder;
  const env = [
    `      MAIN_URL: ${q(o.mainUrl.replace(/\/+$/, ""))}`,
    `      NODE_TOKEN: ${q(token)}`,
  ];

  if (o.variant === "plain") {
    return [
      "# bitmagnet remote DHT node: crawls the DHT and sends what it finds",
      "# to the main install. It needs no database.",
      "services:",
      "  bitmagnet-dht-node:",
      `    image: ${image}`,
      "    container_name: bitmagnet-dht-node",
      '    command: ["dht-node"]',
      "    restart: unless-stopped",
      "    environment:",
      ...env,
      "    ports:",
      `      - "${port}:${port}/udp"`,
      `      - "${port}:${port}/tcp"`,
      "",
    ].join("\n");
  }

  return [
    "# bitmagnet remote DHT node behind a VPN (gluetun). All DHT traffic",
    "# goes through the VPN; only the main is reached outside it.",
    "services:",
    "  gluetun:",
    "    image: qmcgaw/gluetun:latest",
    "    container_name: bitmagnet-dht-vpn",
    "    cap_add:",
    "      - NET_ADMIN",
    "    devices:",
    "      - /dev/net/tun:/dev/net/tun",
    "    restart: unless-stopped",
    "    environment:",
    "      # Your VPN provider's settings; see the gluetun wiki.",
    '      VPN_SERVICE_PROVIDER: "your-provider"',
    '      VPN_TYPE: "wireguard"',
    '      WIREGUARD_PRIVATE_KEY: "your-key"',
    "      # Lets the node reach the main on the LAN and over Tailscale.",
    `      FIREWALL_OUTBOUND_SUBNETS: ${q(outboundSubnets(o.mainUrl).join(","))}`,
    "      # If your provider forwards a port (ProtonVPN, PIA and others), turn",
    "      # it on: gluetun writes the port to a file, the node listens on it",
    "      # and other DHT peers can reach it. Also set DHT_SERVER_PORT_FILE below.",
    '      # VPN_PORT_FORWARDING: "on"',
    '      # VPN_PORT_FORWARDING_STATUS_FILE: "/tmp/gluetun/forwarded_port"',
    "    volumes:",
    "      - gluetun_data:/tmp/gluetun",
    "  bitmagnet-dht-node:",
    `    image: ${image}`,
    "    container_name: bitmagnet-dht-node",
    '    command: ["dht-node"]',
    '    network_mode: "service:gluetun"',
    "    depends_on:",
    "      - gluetun",
    "    restart: unless-stopped",
    "    environment:",
    ...env,
    "      # With port forwarding on: listen on the forwarded port, and restart",
    "      # on the new one when the VPN changes it.",
    '      # DHT_SERVER_PORT_FILE: "/tmp/gluetun/forwarded_port"',
    "    volumes:",
    "      - gluetun_data:/tmp/gluetun:ro",
    "volumes:",
    "  gluetun_data:",
    "",
  ].join("\n");
}
