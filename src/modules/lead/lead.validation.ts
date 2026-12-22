import { z } from "zod";

const phoneRegex = /^01[3-9]\d{8}$/;

export const createLeadSchema = z.object({
  body: z.object({
    name: z
      .string({ required_error: "Name is required" })
      .trim()
      .min(2, "Name must be at least 2 characters")
      .max(100, "Name is too long"),
    phoneNumber: z
      .string({ required_error: "Phone number is required" })
      .trim()
      .regex(phoneRegex, "Phone number must be a valid Bangladeshi number"),
    email: z
      .string({ required_error: "Email is required" })
      .trim()
      .email("Email must be valid")
      .max(150, "Email is too long"),
  }),
});

export const listLeadsSchema = z.object({
  query: z.object({
    page: z.coerce.number().int().min(1).optional(),
    limit: z.coerce.number().int().min(1).max(100).optional(),
    search: z.string().trim().optional(),
  }),
});

export const deleteLeadSchema = z.object({
  params: z.object({
    id: z.string({ required_error: "Lead id is required" }).uuid("Lead id must be valid"),
  }),
});
