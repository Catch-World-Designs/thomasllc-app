import { z } from "zod";

const PASSWORD_MESSAGE =
  "Password must be 12-128 characters and include uppercase, lowercase, number, and symbol.";

export const strongPasswordSchema = z
  .string()
  .min(12, PASSWORD_MESSAGE)
  .max(128, PASSWORD_MESSAGE)
  .refine((value) => /[a-z]/.test(value), PASSWORD_MESSAGE)
  .refine((value) => /[A-Z]/.test(value), PASSWORD_MESSAGE)
  .refine((value) => /\d/.test(value), PASSWORD_MESSAGE)
  .refine((value) => /[^A-Za-z0-9]/.test(value), PASSWORD_MESSAGE);

export const STRONG_PASSWORD_MESSAGE = PASSWORD_MESSAGE;
