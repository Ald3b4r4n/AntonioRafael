import { existsSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import {
  CATEGORIES,
  COMPACT,
  FEATURED,
  PROJECTS,
  REGULAR,
} from "../../src/data/projects";

describe("projects data", () => {
  it("has unique slugs", () => {
    const slugs = PROJECTS.map((p) => p.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
  });

  it("uses only known categories", () => {
    const ids = CATEGORIES.map((c) => c.id);
    for (const p of PROJECTS) expect(ids).toContain(p.category);
  });

  it("every image exists in /public and has alt text", () => {
    for (const p of PROJECTS) {
      for (const img of p.images ?? []) {
        expect(img.alt.length).toBeGreaterThan(5);
        expect(existsSync(join("public", img.src))).toBe(true);
      }
    }
  });

  it("every project is reachable (link, or marked private)", () => {
    for (const p of PROJECTS) {
      expect(Boolean(p.demo || p.repo || p.private)).toBe(true);
    }
  });

  it("private projects never expose a repository link", () => {
    for (const p of PROJECTS.filter((x) => x.private)) {
      expect(p.repo).toBeUndefined();
    }
  });

  it("compact entries have a link; sections partition the list", () => {
    for (const p of COMPACT) expect(p.demo ?? p.repo).toBeTruthy();
    expect(FEATURED.length + REGULAR.length + COMPACT.length).toBe(
      PROJECTS.length,
    );
  });
});
