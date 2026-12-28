import { describe, expect, it } from "vitest";
import { parseSiteUrl } from "./env";

describe("parseSiteUrl", () => {
  it("returns null when the variable is missing or empty", () => {
    expect(parseSiteUrl(undefined)).toBeNull();
    expect(parseSiteUrl("")).toBeNull();
  });

  it("returns the origin without a path or trailing slash", () => {
    expect(parseSiteUrl("https://example.com/")).toBe("https://example.com");
  });

  it.each(["example.com", "ftp://example.com", "javascript:alert(1)"])("rejects %s", (value) => {
    expect(() => parseSiteUrl(value)).toThrow("SITE_URL");
  });
});
