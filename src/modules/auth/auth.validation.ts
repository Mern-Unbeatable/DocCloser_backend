import { z } from "zod";

export const loginSchema = z.object({
  body: z.object({
    phoneNumber: z
      .string({ required_error: "Phone number is required" })
      .trim()
      .min(11, "Phone number must be at least 11 digits")
      .max(15, "Phone number is too long"),
    password: z
      .string({ required_error: "Password is required" })
      .min(1, "Password is required"),
  }),
});
