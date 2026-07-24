import { describe, expect, it } from "vitest";
import { VERTICALS, VERTICAL_MAP } from "@/lib/verticals";

describe("VERTICAL_MAP (lib/verticals.ts)", () => {
  it("indexes every vertical from VERTICALS by its id", () => {
    for (const vertical of VERTICALS) {
      expect(VERTICAL_MAP[vertical.id]).toEqual(vertical);
    }
  });

  it("has exactly one entry per vertical, no more, no less", () => {
    expect(Object.keys(VERTICAL_MAP)).toHaveLength(VERTICALS.length);
  });
});
