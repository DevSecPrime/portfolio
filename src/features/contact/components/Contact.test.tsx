import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, expect, it } from "vitest";
import { ContactPage } from "./ContactPage";
import { ContactTeaser } from "./ContactTeaser";

afterEach(cleanup);

it("links the teaser to the contact page and shows the public email", () => {
  const email = "person@example.com";
  render(<ContactTeaser email={email} />);

  expect(screen.getByRole("link", { name: "Open contact form" }).getAttribute("href")).toBe(
    "/contact",
  );
  expect(screen.getByRole("link", { name: email }).getAttribute("href")).toBe(`mailto:${email}`);
});

it("shows only the form on the contact route without profile links", () => {
  render(<ContactPage jobTitle="Backend Engineer" location="Surat, India" />);

  expect(screen.getByRole("button", { name: "Submit message" })).toBeTruthy();
  expect(screen.queryByRole("link", { name: /GitHub/i })).toBeNull();
  expect(screen.queryByRole("link", { name: /LinkedIn/i })).toBeNull();
  expect(screen.queryByRole("navigation", { name: "Direct contact links" })).toBeNull();
});
