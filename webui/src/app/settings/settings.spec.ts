import { describeDuration, parseGoDuration } from "./go-duration";
import { sectionOf } from "./settings.component";
import { labelKey } from "./setting-field.component";

describe("settings helpers", () => {
  it("parses Go durations the way the server does", () => {
    expect(parseGoDuration("0")).toBe(0);
    expect(parseGoDuration("90s")).toBe(90_000);
    expect(parseGoDuration("15m")).toBe(900_000);
    expect(parseGoDuration("1h30m")).toBe(5_400_000);
    expect(parseGoDuration("720h0m0s")).toBe(720 * 3_600_000);
    expect(parseGoDuration("1.5h")).toBe(5_400_000);
  });

  it("rejects what Go would reject", () => {
    for (const bad of ["", "15", "1d", "1 h", "h", "-5m", "15mins"]) {
      expect(parseGoDuration(bad)).withContext(bad).toBeNull();
    }
  });

  it("describes durations for people", () => {
    expect(describeDuration(5_400_000)).toBe("1 h 30 min");
    expect(describeDuration(30 * 86_400_000)).toBe("30 d");
    expect(describeDuration(0)).toBe("0");
  });

  it("puts every setting in a section", () => {
    expect(sectionOf("log.level")).toBe("general");
    expect(sectionOf("workers.enabled")).toBe("general");
    expect(sectionOf("tmdb.api_key")).toBe("metadata");
    expect(sectionOf("metadata_agents.match_strictness")).toBe("metadata");
    expect(sectionOf("db_trim.sources")).toBe("storage");
    expect(sectionOf("http_server.trusted_proxies")).toBe("network");
    expect(sectionOf("auth.require_torznab_key")).toBe("security");
    // Settings added later still show up somewhere.
    expect(sectionOf("brand_new.thing")).toBe("general");
  });

  it("builds translation keys without nesting on dots", () => {
    expect(labelKey("http_server.cors.allowed_origins")).toBe(
      "settings.fields.http_server__cors__allowed_origins",
    );
  });
});
