import { expect, it } from "vitest";
import { trimContactValues, validateContactForm } from "./contactFormValidation";

it("trims whitespace before validation", () => {
  const errors = validateContactForm({
    fullName: "  Aryan  ",
    email: "  test@example.com  ",
    subject: "  Hello  ",
    message: "  Long enough message here.  ",
  });

  expect(errors).toEqual({});
  expect(
    trimContactValues({
      fullName: "  Aryan  ",
      email: " test@example.com ",
      subject: " Hi ",
      message: " Message text here. ",
    }),
  ).toEqual({
    fullName: "Aryan",
    email: "test@example.com",
    subject: "Hi",
    message: "Message text here.",
  });
});

it("rejects empty and invalid fields", () => {
  const errors = validateContactForm({
    fullName: "",
    email: "not-an-email",
    subject: "no",
    message: "short",
  });

  expect(errors.fullName).toBeTruthy();
  expect(errors.email).toBeTruthy();
  expect(errors.subject).toBeTruthy();
  expect(errors.message).toBeTruthy();
});
