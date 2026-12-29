"use client";

import { useId, useRef, useState, type FormEvent } from "react";
import { CONTACT_LIMITS } from "../services/contactFormValidation";
import { submitContactForm } from "../services/contactFormSubmit";
import type { ContactFormErrors, ContactFormField, ContactFormValues } from "../types";
import { isContactFormValid, validateContactForm } from "../services/contactFormValidation";

type ContactFormProps = {
  ownerEmail: string;
};

const emptyValues = (): ContactFormValues => ({
  fullName: "",
  email: "",
  subject: "",
  message: "",
});

const fields: {
  name: ContactFormField;
  label: string;
  placeholder: string;
  multiline?: boolean;
}[] = [
  { name: "fullName", label: "Full name", placeholder: "Your name" },
  { name: "email", label: "Email address", placeholder: "you@company.com" },
  { name: "subject", label: "Subject", placeholder: "What would you like to discuss?" },
  {
    name: "message",
    label: "Message",
    placeholder: "Describe your project, role, or question…",
    multiline: true,
  },
];

const inputClass =
  "w-full border border-paper/15 bg-ink/70 px-4 py-3.5 text-paper outline-none backdrop-blur-sm transition duration-200 placeholder:text-muted/80 focus:border-energy focus:bg-ink-raised/90 focus:neon-box disabled:cursor-not-allowed disabled:opacity-60";

export function ContactForm({ ownerEmail }: ContactFormProps) {
  const formId = useId();
  const submitLock = useRef(false);
  const [values, setValues] = useState<ContactFormValues>(emptyValues);
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [touched, setTouched] = useState<Partial<Record<ContactFormField, boolean>>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const showError = (field: ContactFormField) =>
    touched[field] || submitting ? errors[field] : undefined;

  const updateField = (field: ContactFormField, value: string) => {
    setValues((current) => ({ ...current, [field]: value }));
    if (touched[field]) {
      const next = validateContactForm({ ...values, [field]: value });
      setErrors((current) => ({ ...current, [field]: next[field] }));
    }
  };

  const onBlur = (field: ContactFormField) => {
    setTouched((current) => ({ ...current, [field]: true }));
    const next = validateContactForm(values);
    setErrors(next);
  };

  const onSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (submitLock.current || submitting) return;

    const nextErrors = validateContactForm(values);
    setErrors(nextErrors);
    setTouched({ fullName: true, email: true, subject: true, message: true });

    if (!isContactFormValid(nextErrors)) return;

    submitLock.current = true;
    setSubmitting(true);
    setSubmitError(null);

    void submitContactForm(values).then((result) => {
      setSubmitting(false);
      submitLock.current = false;

      if (result.status === "error") {
        if (result.code === "validation" && result.errors) setErrors(result.errors);
        setSubmitError(
          result.code === "network"
            ? "Something went wrong. Try again in a moment."
            : "Please fix the highlighted fields.",
        );
        return;
      }

      setSubmitted(true);
    });
  };

  const resetForm = () => {
    setValues(emptyValues());
    setErrors({});
    setTouched({});
    setSubmitted(false);
    setSubmitError(null);
  };

  if (submitted) {
    return (
      <div
        className="border-2 border-energy/60 bg-ink-raised p-8 text-paper neon-box"
        role="status"
        aria-live="polite"
      >
        <p className="font-display text-2xl text-energy neon-text">Ready to send</p>
        <p className="mt-4 max-w-prose text-muted">
          Your message passed validation. Delivery is not connected to a server yet, so nothing was
          sent. When the API is live, this form will submit automatically. Until then, email{" "}
          <a
            href={`mailto:${ownerEmail}`}
            className="font-bold text-paper underline hover:text-energy"
          >
            {ownerEmail}
          </a>{" "}
          directly.
        </p>
        <button
          type="button"
          onClick={resetForm}
          className="mt-8 min-h-12 border-2 border-paper px-6 py-2 font-bold transition hover:border-flame hover:text-flame"
        >
          Write another message
        </button>
      </div>
    );
  }

  return (
    <form
      id={formId}
      noValidate
      onSubmit={onSubmit}
      className="space-y-5"
      aria-describedby={submitError ? `${formId}-error` : undefined}
    >
      <p className="text-sm text-muted">
        Fields marked <span className="text-flame">*</span> are required.
      </p>

      <div className="grid gap-5 sm:grid-cols-2">
        {fields.slice(0, 2).map(({ name, label, placeholder }) => {
          const errorId = `${formId}-${name}-error`;
          const error = showError(name);
          const maxLength =
            name === "fullName" ? CONTACT_LIMITS.fullName.max : CONTACT_LIMITS.email.max;

          return (
            <BundleField
              key={name}
              formId={formId}
              name={name}
              label={label}
              placeholder={placeholder}
              errorId={errorId}
              error={error}
              maxLength={maxLength}
              value={values[name]}
              submitting={submitting}
              onChange={(value) => updateField(name, value)}
              onBlur={() => onBlur(name)}
            />
          );
        })}
      </div>

      {fields.slice(2).map(({ name, label, placeholder, multiline }) => {
        const errorId = `${formId}-${name}-error`;
        const error = showError(name);
        const maxLength =
          name === "subject" ? CONTACT_LIMITS.subject.max : CONTACT_LIMITS.message.max;

        return (
          <div key={name} className="grid gap-2">
            <label htmlFor={`${formId}-${name}`} className="text-sm font-bold tracking-wide">
              {label} <span className="text-flame">*</span>
            </label>
            {multiline ? (
              <textarea
                id={`${formId}-${name}`}
                name={name}
                required
                rows={6}
                maxLength={maxLength}
                value={values[name]}
                placeholder={placeholder}
                disabled={submitting}
                aria-invalid={error ? true : undefined}
                aria-describedby={error ? errorId : undefined}
                className={`${inputClass} min-h-36 resize-y`}
                onChange={(event) => updateField(name, event.target.value)}
                onBlur={() => onBlur(name)}
              />
            ) : (
              <input
                id={`${formId}-${name}`}
                name={name}
                type={name === "email" ? "email" : "text"}
                autoComplete={name === "email" ? "email" : name === "fullName" ? "name" : undefined}
                required
                maxLength={maxLength}
                value={values[name]}
                placeholder={placeholder}
                disabled={submitting}
                aria-invalid={error ? true : undefined}
                aria-describedby={error ? errorId : undefined}
                className={inputClass}
                onChange={(event) => updateField(name, event.target.value)}
                onBlur={() => onBlur(name)}
              />
            )}
            {error ? (
              <p id={errorId} className="text-sm text-flame" role="alert">
                {error}
              </p>
            ) : null}
          </div>
        );
      })}

      {submitError ? (
        <p id={`${formId}-error`} className="text-sm text-flame" role="alert">
          {submitError}
        </p>
      ) : null}

      <div className="border-t border-paper/10 pt-6">
        <button
          type="submit"
          disabled={submitting}
          className="group inline-flex min-h-12 w-full items-center justify-center gap-2 border-2 border-paper bg-paper px-8 py-3.5 font-bold text-ink transition duration-200 hover:border-energy hover:bg-energy hover:text-paper hover:neon-box disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto sm:min-w-[16rem]"
        >
          {submitting ? "Checking…" : "Submit message"}
          <span
            aria-hidden="true"
            className="transition-transform duration-200 group-hover:translate-x-0.5"
          >
            →
          </span>
        </button>
      </div>
    </form>
  );
}

type BundleFieldProps = {
  formId: string;
  name: ContactFormField;
  label: string;
  placeholder: string;
  errorId: string;
  error: string | undefined;
  maxLength: number;
  value: string;
  submitting: boolean;
  onChange: (value: string) => void;
  onBlur: () => void;
};

function BundleField({
  formId,
  name,
  label,
  placeholder,
  errorId,
  error,
  maxLength,
  value,
  submitting,
  onChange,
  onBlur,
}: BundleFieldProps) {
  return (
    <div className="grid gap-2">
      <label htmlFor={`${formId}-${name}`} className="text-sm font-bold tracking-wide">
        {label} <span className="text-flame">*</span>
      </label>
      <input
        id={`${formId}-${name}`}
        name={name}
        type={name === "email" ? "email" : "text"}
        autoComplete={name === "email" ? "email" : "name"}
        required
        maxLength={maxLength}
        value={value}
        placeholder={placeholder}
        disabled={submitting}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errorId : undefined}
        className={inputClass}
        onChange={(event) => onChange(event.target.value)}
        onBlur={onBlur}
      />
      {error ? (
        <p id={errorId} className="text-sm text-flame" role="alert">
          {error}
        </p>
      ) : null}
    </div>
  );
}
