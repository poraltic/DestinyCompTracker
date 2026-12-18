import { describe, expect, it } from "vitest";
import { getModeName } from "./gameModes";

describe("getModeName", () => {
  it.each([
    [31, "Heavy Metal"],
    [43, "Iron Banner Control"],
    [71, "Competitive Clash (3v3)"],
    [84, "Trials of Osiris"],
    [89, "Competitive Collision (3v3 Control)"],
  ])("names mode %i", (mode, name) => {
    expect(getModeName(mode)).toBe(name);
  });

  it("falls back to a neutral label for modes it doesn't know", () => {
    expect(getModeName(37)).toBe("Crucible (mode 37)");
  });
});
