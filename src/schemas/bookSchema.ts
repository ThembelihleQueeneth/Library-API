import { z } from "zod";

export const bookSchema = z.object({
    title: z.string().min(1, "Title is required").trim(),
    description: z.string().optional(),
    year: z.number().int().min(1000).max(new Date().getFullYear()).optional(),
    authorId: z.number().int().positive("Invalid authorId"),
    isbn: z.string().optional(),
});

export const updateBookSchema = bookSchema.partial();
