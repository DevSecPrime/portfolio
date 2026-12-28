import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, expect, it } from "vitest";
import { Contact } from "./Contact";

afterEach(cleanup);

const props = {
  name: "Test Person",
  email: "person@example.com",
  githubUrl: "https://github.com/example",
  linkedinUrl: "https://www.linkedin.com/in/example",
};

it("hides the resume link while there is no public resume", () => {
  render(<Contact {...props} resumeUrl={null} />);

  expect(screen.queryByRole("link", { name: "Download resume" })).toBeNull();
  expect(screen.getByRole("link", { name: props.email }).getAttribute("href")).toBe(
    `mailto:${props.email}`,
  );
});

it("shows the resume link when there is a public resume", () => {
  render(<Contact {...props} resumeUrl="/resume.pdf" />);

  expect(screen.getByRole("link", { name: "Download resume" }).getAttribute("href")).toBe(
    "/resume.pdf",
  );
});
