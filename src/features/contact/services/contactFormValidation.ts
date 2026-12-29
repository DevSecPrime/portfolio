import type { ContactFormErrors, ContactFormField, ContactFormValues } from "../types";

export const CONTACT_LIMITS = {
  fullName: { min: 2, max: 120 },
  email: { max: 254 },
  subject: { min: 3, max: 200 },
  message: { min: 10, max: 5000 },
} as const;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function trimContactValues(values: ContactFormValues): ContactFormValues {
  return {
    fullName: values.fullName.trim(),
    email: values.email.trim(),
    subject: values.subject.trim(),
    message: values.message.trim(),
  };
}

function validateField(field: ContactFormField, value: string): string | undefined {
  switch (field) {
    case "fullName": {
      if (!value) return "Enter your full name.";
      if (value.length < CONTACT_LIMITS.fullName.min) return "Name is too short.";
      if (value.length > CONTACT_LIMITS.fullName.max) return "Name is too long.";
      return undefined;
    }
    case "email": {
      if (!value) return "Enter your email address.";
      if (value.length > CONTACT_LIMITS.email.max) return "Email is too long.";
      if (!EMAIL_PATTERN.test(value)) return "Enter a valid email address.";
      return undefined;
    }
    case "subject": {
      if (!value) return "Enter a subject.";
      if (value.length < CONTACT_LIMITS.subject.min) return "Subject is too short.";
      if (value.length > CONTACT_LIMITS.subject.max) return "Subject is too long.";
      return undefined;
    }
    case "message": {
      if (!value) return "Enter your message.";
      if (value.length < CONTACT_LIMITS.message.min) return "Message is too short.";
      if (value.length > CONTACT_LIMITS.message.max) return "Message is too long.";
      return undefined;
    }
  }
}

export function validateContactForm(values: ContactFormValues): ContactFormErrors {
  const trimmed = trimContactValues(values);
  const errors: ContactFormErrors = {};

  (Object.keys(trimmed) as ContactFormField[]).forEach((field) => {
    const message = validateField(field, trimmed[field]);
    if (message) errors[field] = message;
  });

  return errors;
}

export function isContactFormValid(errors: ContactFormErrors): boolean {
  return Object.keys(errors).length === 0;
}
