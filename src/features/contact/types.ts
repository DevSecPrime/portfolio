/** Values collected from the contact form. */
export type ContactFormValues = {
  fullName: string;
  email: string;
  subject: string;
  message: string;
};

export type ContactFormField = keyof ContactFormValues;

export type ContactFormErrors = Partial<Record<ContactFormField, string>>;
