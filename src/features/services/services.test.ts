import { expect, it } from "vitest";
import { serviceOfferings } from "@/content/services";

it("lists six distinct client services", () => {
  expect(serviceOfferings).toHaveLength(6);
  expect(new Set(serviceOfferings.map(({ id }) => id)).size).toBe(6);
});

it("gives every service a summary and at least three capabilities", () => {
  for (const service of serviceOfferings) {
    expect(service.title.length).toBeGreaterThan(10);
    expect(service.summary.length).toBeGreaterThan(40);
    expect(service.capabilities.length).toBeGreaterThanOrEqual(3);
  }
});
