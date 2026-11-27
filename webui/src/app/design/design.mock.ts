// Sample data for the Phase 5.0 design review page. Not real torrents.

export interface MockResult {
  id: string;
  title: string;
  type: string;
  quality: string;
  size: string;
  files: number;
  seeders: number;
  leechers: number;
  age: string;
  source: "DHT" | "Prowlarr" | "RSS";
}

export const searchResults: MockResult[] = [
  {
    id: "r1",
    title: "Night Train to Lisbon (2013) 1080p WEB-DL",
    type: "Movie",
    quality: "1080p",
    size: "4.2 GB",
    files: 3,
    seeders: 412,
    leechers: 38,
    age: "2h",
    source: "DHT",
  },
  {
    id: "r2",
    title: "The Long Way Home S02E04 720p HDTV",
    type: "TV",
    quality: "720p",
    size: "1.1 GB",
    files: 1,
    seeders: 96,
    leechers: 12,
    age: "5h",
    source: "Prowlarr",
  },
  {
    id: "r3",
    title: "Open Mountain Field Recordings Vol. 3 FLAC",
    type: "Music",
    quality: "FLAC",
    size: "612 MB",
    files: 14,
    seeders: 31,
    leechers: 2,
    age: "1d",
    source: "RSS",
  },
  {
    id: "r4",
    title: "Debian 13.2 amd64 netinst",
    type: "Software",
    quality: "—",
    size: "754 MB",
    files: 1,
    seeders: 1880,
    leechers: 64,
    age: "3d",
    source: "DHT",
  },
  {
    id: "r5",
    title: "Harbour Lights (1998) 2160p UHD Remux",
    type: "Movie",
    quality: "2160p",
    size: "58.9 GB",
    files: 5,
    seeders: 18,
    leechers: 44,
    age: "6d",
    source: "Prowlarr",
  },
  {
    id: "r6",
    title: "Practical Electronics for Hobbyists (EPUB)",
    type: "Ebook",
    quality: "—",
    size: "18 MB",
    files: 1,
    seeders: 7,
    leechers: 0,
    age: "12d",
    source: "DHT",
  },
];

export const searchFacets = [
  { key: "movie", label: "Movies", count: "412k", icon: "movie" },
  { key: "tv", label: "TV shows", count: "318k", icon: "live_tv" },
  { key: "music", label: "Music", count: "96k", icon: "music_note" },
  { key: "ebook", label: "Ebooks", count: "41k", icon: "menu_book" },
  { key: "software", label: "Software", count: "22k", icon: "terminal" },
  { key: "unknown", label: "Unknown", count: "351k", icon: "help" },
];

export interface MockJob {
  id: string;
  queue: string;
  status: "processed" | "pending" | "failed" | "retry";
  priority: number;
  attempts: string;
  created: string;
  ran: string;
  payload: string;
  error?: string;
}

export const jobs: MockJob[] = [
  {
    id: "j-48121",
    queue: "process_torrent",
    status: "failed",
    priority: 2,
    attempts: "3 / 3",
    created: "14:02:11",
    ran: "14:06:40",
    payload: '{"infoHashes":["5f2c…e91a"],"classifyMode":"default"}',
    error: "tmdb: 429 Too Many Requests (retry budget used)",
  },
  {
    id: "j-48120",
    queue: "process_torrent",
    status: "retry",
    priority: 2,
    attempts: "2 / 3",
    created: "14:01:58",
    ran: "14:05:12",
    payload: '{"infoHashes":["a01b…77c4"]}',
    error: "context deadline exceeded",
  },
  {
    id: "j-48119",
    queue: "process_torrent_batch",
    status: "processed",
    priority: 1,
    attempts: "1 / 3",
    created: "13:59:30",
    ran: "13:59:41",
    payload: '{"batch":500,"cursor":"…"}',
  },
  {
    id: "j-48118",
    queue: "process_torrent",
    status: "pending",
    priority: 2,
    attempts: "0 / 3",
    created: "13:58:02",
    ran: "—",
    payload: '{"infoHashes":["c9d3…10fe"]}',
  },
  {
    id: "j-48117",
    queue: "db_trim",
    status: "processed",
    priority: 5,
    attempts: "1 / 1",
    created: "13:00:00",
    ran: "13:00:04",
    payload: '{"dryRun":true}',
  },
];

export const activitySeries = [
  { label: "Mon", dht: 8200, prowlarr: 1200 },
  { label: "Tue", dht: 9100, prowlarr: 1400 },
  { label: "Wed", dht: 7600, prowlarr: 2100 },
  { label: "Thu", dht: 10400, prowlarr: 1700 },
  { label: "Fri", dht: 11800, prowlarr: 2600 },
  { label: "Sat", dht: 12900, prowlarr: 3100 },
  { label: "Sun", dht: 9900, prowlarr: 2300 },
];

export const queueSeries = [
  { processed: 120, pending: 40, failed: 2 },
  { processed: 180, pending: 65, failed: 4 },
  { processed: 160, pending: 90, failed: 3 },
  { processed: 240, pending: 70, failed: 8 },
  { processed: 310, pending: 52, failed: 5 },
  { processed: 280, pending: 38, failed: 2 },
  { processed: 350, pending: 30, failed: 6 },
  { processed: 330, pending: 44, failed: 3 },
  { processed: 390, pending: 26, failed: 1 },
  { processed: 420, pending: 20, failed: 2 },
];

export const swatches = [
  "bg",
  "surface",
  "card",
  "inset",
  "text",
  "text-muted",
  "text-dim",
  "accent",
  "ok-fg",
  "warn-fg",
  "danger-fg",
  "info-fg",
  "violet-fg",
];
