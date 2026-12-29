import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, expect, it } from "vitest";
import { ContactAside } from "./ContactAside";
import { ContactTeaser } from "./ContactTeaser";

afterEach(cleanup);

const props = {
  name: "Test Person",
  email: "person@example.com",
  githubUrl: "https://github.com/example",
  linkedinUrl: "https://www.linkedin.com/in/example",
};

it("links the teaser to the contact page", () => {
  render(<ContactTeaser email={props.email} />);

  expect(screen.getByRole("link", { name: "Open contact form" }).getAttribute("href")).toBe(
    "/contact",
  );
});

it("hides the resume link on the aside while there is no public resume", () => {
  render(<ContactAside {...props} resumeUrl={null} />);

  expect(screen.queryByRole("link", { name: "Download resume" })).toBeNull();
  expect(
    screen
      .getByRole("navigation", { name: "Direct contact links" })
      .querySelector(`a[href="mailto:${props.email}"]`),
  ).not.toBeNull();
});

it("shows the resume link on the aside when there is a public resume", () => {
  render(<ContactAside {...props} resumeUrl="/resume.pdf" />);

  expect(screen.getByRole("link", { name: "Download resume" }).getAttribute("href")).toBe(
    "/resume.pdf",
  );
});
