import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { Contact } from "./Contact";

vi.mock("./GateScene", () => ({ GateScene: () => null }));
vi.mock("@/components/motion/PlayInView", () => ({ PlayInView: () => null }));
afterEach(cleanup);

const props = {
  heading: { title: "Talk to me", label: "Contact", japanese: "連絡" },
  email: "person@example.com",
  githubUrl: "https://example.com/github",
  linkedinUrl: "https://example.com/linkedin",
};

it("links to email, GitHub and LinkedIn, and hides the resume while there is none", () => {
  render(<Contact {...props} resumeUrl={null} />);

  const hrefs = screen.getAllByRole("link").map((link) => link.getAttribute("href"));
  expect(hrefs).toEqual(["mailto:person@example.com", props.githubUrl, props.linkedinUrl]);
});

it("shows the resume when there is a file", () => {
  render(<Contact {...props} resumeUrl="/resume.pdf" />);

  expect(screen.getByRole("link", { name: "Resume (PDF)" }).getAttribute("href")).toBe(
    "/resume.pdf",
  );
});
