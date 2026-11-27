import { TestBed } from "@angular/core/testing";
import { BROWSER_STORAGE } from "../browser-storage/browser-storage.service";
import {
  THEME_STORAGE_KEY,
  ThemeManager,
  parseStoredTheme,
} from "./theme-manager.service";

class MemoryStorage implements Storage {
  private m = new Map<string, string>();
  get length() {
    return this.m.size;
  }
  clear() {
    this.m.clear();
  }
  getItem(k: string) {
    return this.m.get(k) ?? null;
  }
  key(i: number) {
    return [...this.m.keys()][i] ?? null;
  }
  removeItem(k: string) {
    this.m.delete(k);
  }
  setItem(k: string, v: string) {
    this.m.set(k, v);
  }
}

describe("parseStoredTheme", () => {
  it("maps the four old themes onto dark and light", () => {
    expect(parseStoredTheme("classic")).toBe("light");
    expect(parseStoredTheme("clean")).toBe("light");
    expect(parseStoredTheme("neon")).toBe("dark");
    expect(parseStoredTheme("tundra")).toBe("dark");
  });

  it("keeps new values and ignores unknown ones", () => {
    expect(parseStoredTheme("dark")).toBe("dark");
    expect(parseStoredTheme("light")).toBe("light");
    expect(parseStoredTheme("purple")).toBeUndefined();
    expect(parseStoredTheme(null)).toBeUndefined();
  });
});

describe("ThemeManager", () => {
  let storage: MemoryStorage;
  const root = document.documentElement;

  function create(): ThemeManager {
    TestBed.configureTestingModule({
      providers: [{ provide: BROWSER_STORAGE, useValue: storage }],
    });
    return TestBed.inject(ThemeManager);
  }

  beforeEach(() => {
    storage = new MemoryStorage();
  });

  it("honours a saved legacy theme and rewrites it in the new form", () => {
    storage.setItem(THEME_STORAGE_KEY, "classic");
    const tm = create();
    expect(tm.mode()).toBe("light");
    expect(tm.choice()).toBe("light");
    expect(root.getAttribute("data-theme")).toBe("light");
    expect(root.classList.contains("bm")).toBeTrue();
    expect(storage.getItem(THEME_STORAGE_KEY)).toBe("light");
  });

  it("toggles and remembers the choice", () => {
    storage.setItem(THEME_STORAGE_KEY, "dark");
    const tm = create();
    tm.toggle();
    expect(tm.mode()).toBe("light");
    expect(storage.getItem(THEME_STORAGE_KEY)).toBe("light");
    expect(root.getAttribute("data-theme")).toBe("light");
  });

  it("forgets the choice when set to follow the system", () => {
    storage.setItem(THEME_STORAGE_KEY, "light");
    const tm = create();
    tm.setTheme("auto");
    expect(tm.choice()).toBe("auto");
    expect(storage.getItem(THEME_STORAGE_KEY)).toBeNull();
    expect(["dark", "light"]).toContain(tm.mode());
  });
});
