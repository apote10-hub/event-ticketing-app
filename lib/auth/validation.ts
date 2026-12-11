import { z } from "zod";

const passwordSchema = z
  .string()
  .min(10, "Password must be at least 10 characters.")
  .max(72, "Password must be no longer than 72 characters.")
  .refine((password) => Buffer.byteLength(password, "utf8") <= 72, {
    message: "Password is too long.",
  })
  .refine((password) => /[a-z]/i.test(password), {
    message: "Password must include a letter.",
  })
  .refine((password) => /\d/.test(password), {
    message: "Password must include a number.",
  });

export const loginSchema = z.object({
  email: z
    .string()
    .trim()
    .email()
    .max(254)
    .transform((email) => email.toLowerCase()),
  password: z
    .string()
    .min(1)
    .max(72)
    .refine((password) => Buffer.byteLength(password, "utf8") <= 72),
});

export const registerSchema = z.object({
  name: z.string().trim().min(2, "Name must be at least 2 characters.").max(100),
  email: z
    .string()
    .trim()
    .email("Enter a valid email address.")
    .max(254)
    .transform((email) => email.toLowerCase()),
  password: passwordSchema,
});
