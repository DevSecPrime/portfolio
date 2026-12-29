import type { ContactFormValues } from "../types";
import {
  isContactFormValid,
  trimContactValues,
  validateContactForm,
} from "./contactFormValidation";

export type ContactSubmitSuccess = {
  status: "success";
  /** True until a backend endpoint stores and delivers the message. */
  pendingDelivery: true;
  values: ContactFormValues;
};

export type ContactSubmitFailure = {
  status: "error";
  code: "validation" | "not_configured" | "network";
  errors?: ReturnType<typeof validateContactForm>;
};

export type ContactSubmitResult = ContactSubmitSuccess | ContactSubmitFailure;

/**
 * Submits the contact form. Phase 1 validates on the client only and does not send data anywhere.
 * Replace the body of this function with a `fetch` to your API in phase 2.
 */
export async function submitContactForm(values: ContactFormValues): Promise<ContactSubmitResult> {
  const trimmed = trimContactValues(values);
  const errors = validateContactForm(trimmed);
  if (!isContactFormValid(errors)) {
    return { status: "error", code: "validation", errors };
  }

  // Placeholder for a future POST /api/contact (or similar). Keep the shape stable for the UI.
  await new Promise((resolve) => setTimeout(resolve, 400));

  return { status: "success", pendingDelivery: true, values: trimmed };
}
