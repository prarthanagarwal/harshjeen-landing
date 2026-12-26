import { describe, expect, it } from "vitest";

import { daysUntil, wireToCut } from "@/lib/play";

describe("daysUntil", () => {
  it("counts calendar days, whatever the hour", () => {
    expect(daysUntil("2027-01-23", new Date(2026, 11, 26, 23, 59))).toBe(28);
    expect(daysUntil("2027-01-23", new Date(2027, 0, 23, 8))).toBe(0);
    expect(daysUntil("2027-01-23", new Date(2027, 0, 24))).toBe(-1);
  });
});

describe("wireToCut", () => {
  it("follows the first rule that is true", () => {
    expect(wireToCut(["blue", "red", "blue", "white"])).toBe(1);
    expect(wireToCut(["blue", "red", "blue", "red"])).toBe(2);
    expect(wireToCut(["yellow", "blue", "white", "white"])).toBe(3);
    expect(wireToCut(["white", "red", "red", "yellow"])).toBe(3);
  });
});
