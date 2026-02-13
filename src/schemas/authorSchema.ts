import { z } from "zod";

export const authorSchema = z.object({
  name: z.string().min(1, "Name is required").trim(),
  bio: z.string().optional(),
  birthYear: z.number().int().min(1000).max(new Date().getFullYear()).optional(),
});

export const updateAuthorSchema = authorSchema.partial();
