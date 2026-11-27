import { formatLogFields, formatLogLine } from "./system-logs.component";

describe("log formatting", () => {
  const entry = {
    seq: 1,
    time: "2026-11-27T03:00:00Z",
    level: "warn",
    logger: "rssfeed",
    message: "feed failed",
    fields: { feed: "demo", status: 503 },
  };

  it("formats fields as key=value", () => {
    expect(formatLogFields(entry)).toBe("feed=demo status=503");
  });

  it("formats a full line for copy", () => {
    expect(formatLogLine(entry)).toBe(
      "2026-11-27T03:00:00Z WARN rssfeed: feed failed feed=demo status=503",
    );
  });

  it("omits empty logger and fields", () => {
    expect(
      formatLogLine({ ...entry, logger: undefined, fields: undefined }),
    ).toBe("2026-11-27T03:00:00Z WARN: feed failed");
  });
});
