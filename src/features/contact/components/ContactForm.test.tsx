import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, expect, it } from "vitest";
import { ContactForm } from "./ContactForm";

afterEach(cleanup);

it("blocks submit when required fields are empty", () => {
  render(<ContactForm ownerEmail="owner@example.com" />);

  fireEvent.click(screen.getByRole("button", { name: "Submit message" }));

  expect(screen.getAllByRole("alert").length).toBeGreaterThan(0);
});

it("shows success without claiming delivery", async () => {
  render(<ContactForm ownerEmail="owner@example.com" />);

  fireEvent.change(screen.getByLabelText(/Full name/), { target: { value: "Aryan Rana" } });
  fireEvent.change(screen.getByLabelText(/Email address/), {
    target: { value: "client@example.com" },
  });
  fireEvent.change(screen.getByLabelText(/Subject/), { target: { value: "Backend role" } });
  fireEvent.change(screen.getByLabelText(/Message/), {
    target: { value: "We are hiring for a NestJS team. Can we talk next week?" },
  });
  fireEvent.click(screen.getByRole("button", { name: "Submit message" }));

  await waitFor(() => {
    expect(screen.getByRole("status").textContent).toMatch(/not connected to a server/i);
  });
});
