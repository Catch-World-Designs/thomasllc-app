import { z } from "zod";

const PASSWORD_MESSAGE =
  "Password must be at least 8 characters and include a letter and a number.";

export const strongPasswordSchema = z
  .string()
  .min(8, PASSWORD_MESSAGE)
  .max(128, PASSWORD_MESSAGE)
  .refine((value) => /[A-Za-z]/.test(value), PASSWORD_MESSAGE)
  .refine((value) => /\d/.test(value), PASSWORD_MESSAGE);

export const STRONG_PASSWORD_MESSAGE = PASSWORD_MESSAGE;
