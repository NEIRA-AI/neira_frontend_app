import { z, type ZodError } from "zod";

const email = z
  .string()
  .trim()
  .min(1, "emailRequired")
  .email("emailInvalid")
  .max(254, "emailInvalid")
  .transform((value) => value.toLowerCase());

const password = z
  .string()
  .min(8, "passwordRules")
  .max(128, "passwordRules")
  .regex(/\p{L}/u, "passwordRules")
  .regex(/\d/, "passwordRules");

export const emailSchema = email;
export const newPasswordSchema = password;
export const emailCodeSchema = z.string().regex(/^\d{6}$/, "codeLength");

export const loginSchema = z.object({
  email,
  password: z.string().min(1, "passwordRequired"),
});

export const registerSchema = z.object({
  email,
  telegram: z
    .string()
    .trim()
    .refine((value) => !value || /^@?[a-zA-Z0-9_]{5,32}$/.test(value), {
      message: "telegramInvalid",
    })
    .transform((value) => (value ? `@${value.replace(/^@/, "")}` : undefined)),
  password,
  accepted_terms: z.literal(true, "consentRequired"),
  accepted_privacy: z.literal(true, "consentRequired"),
});

export type AuthFieldErrors = Record<string, string>;

const validationKeys = {
  emailRequired: "validation.emailRequired",
  emailInvalid: "validation.emailInvalid",
  passwordRequired: "validation.passwordRequired",
  passwordRules: "validation.passwordRules",
  telegramInvalid: "validation.telegramInvalid",
  consentRequired: "validation.consentRequired",
} as const;

export function validationKey(code: string) {
  return (
    validationKeys[code as keyof typeof validationKeys] ?? "validation.invalid"
  );
}

export function fieldErrors(error: ZodError): AuthFieldErrors {
  const errors: AuthFieldErrors = {};
  for (const issue of error.issues) {
    const field = String(issue.path[0]);
    errors[field] ??= issue.message;
  }
  return errors;
}
