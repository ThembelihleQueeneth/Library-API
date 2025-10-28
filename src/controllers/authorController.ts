import { Request, Response, NextFunction } from "express";
import { authors, nextAuthorId, books } from "../utils/db";
import { ApiError } from "../utils/ApiError";
import { Author } from "../models/author";

// Create new author
export function createAuthor(req: Request, res: Response, next: NextFunction) {
  try {
    const payload = req.body as Partial<Author>;
    // duplicate check by name (simple)
    const existing = authors.find(a => a.name.toLowerCase() === (payload.name || "").toLowerCase());
    if (existing) {
      return next(new ApiError(409, "Author already exists"));
    }
    const newAuthor: Author = {
      id: nextAuthorId(),
      name: payload.name!.trim(),
      bio: payload.bio,
      birthYear: payload.birthYear
    };
    authors.push(newAuthor);
    res.status(201).json(newAuthor);
  } catch (err) {
    next(err);
  }
}

// List all authors (with pagination & search)
export function listAuthors(req: Request, res: Response, next: NextFunction) {
  try {
    let result = [...authors];
    const { q, sort = "name", order = "asc", page = "1", limit = "20" } = req.query as any;

    if (q) {
      const qStr = String(q).toLowerCase();
      result = result.filter(a => a.name.toLowerCase().includes(qStr) || (a.bio || "").toLowerCase().includes(qStr));
    }

    // simple sort
    result.sort((a, b) => {
      const aVal = (a as any)[sort] ?? "";
      const bVal = (b as any)[sort] ?? "";
      if (aVal < bVal) return order === "asc" ? -1 : 1;
      if (aVal > bVal) return order === "asc" ? 1 : -1;
      return 0;
    });

    const p = Math.max(parseInt(page as string, 10) || 1, 1);
    const l = Math.max(parseInt(limit as string, 10) || 20, 1);
    const start = (p - 1) * l;
    const paged = result.slice(start, start + l);

    res.json({ total: result.length, page: p, limit: l, data: paged });
  } catch (err) {
    next(err);
  }
}

// Get author by ID
export function getAuthor(req: Request, res: Response, next: NextFunction) {
  try {
    const id = Number(req.params.id);
    const author = authors.find(a => a.id === id);
    if (!author) return next(new ApiError(404, "Author not found"));
    res.json(author);
  } catch (err) {
    next(err);
  }
}

// Update author
export function updateAuthor(req: Request, res: Response, next: NextFunction) {
  try {
    const id = Number(req.params.id);
    const author = authors.find(a => a.id === id);
    if (!author) return next(new ApiError(404, "Author not found"));
    const payload = req.body as Partial<Author>;
    // avoid duplicate name with other authors
    if (payload.name) {
      const conflict = authors.find(a => a.id !== id && a.name.toLowerCase() === payload.name!.toLowerCase());
      if (conflict) return next(new ApiError(409, "Another author with this name already exists"));
      author.name = payload.name;
    }
    if (payload.bio !== undefined) author.bio = payload.bio;
    if (payload.birthYear !== undefined) author.birthYear = payload.birthYear;
    res.json(author);
  } catch (err) {
    next(err);
  }
}

// Delete author
export function deleteAuthor(req: Request, res: Response, next: NextFunction) {
  try {
    const id = Number(req.params.id);
    const idx = authors.findIndex(a => a.id === id);
    if (idx === -1) return next(new ApiError(404, "Author not found"));
    // Optional: prevent deletion if author has books — for this project we'll allow deletion but also delete their books
    // Remove books by this author
    for (let i = books.length - 1; i >= 0; i--) {
      if (books[i].authorId === id) books.splice(i, 1);
    }
    authors.splice(idx, 1);
    res.status(204).send();
  } catch (err) {
    next(err);
  }
}

// List books by author
export function listBooksByAuthor(req: Request, res: Response, next: NextFunction) {
  try {
    const id = Number(req.params.id);
    const author = authors.find(a => a.id === id);
    if (!author) return next(new ApiError(404, "Author not found"));

    let result = books.filter(b => b.authorId === id);

    const { q, year, sort = "title", order = "asc", page = "1", limit = "20" } = req.query as any;
    if (q) {
      const qStr = String(q).toLowerCase();
      result = result.filter(b => b.title.toLowerCase().includes(qStr) || (b.description || "").toLowerCase().includes(qStr));
    }
    if (year) result = result.filter(b => b.year === Number(year));

    result.sort((a, b) => {
      const aVal = (a as any)[sort] ?? "";
      const bVal = (b as any)[sort] ?? "";
      if (aVal < bVal) return order === "asc" ? -1 : 1;
      if (aVal > bVal) return order === "asc" ? 1 : -1;
      return 0;
    });

    const p = Math.max(parseInt(page as string, 10) || 1, 1);
    const l = Math.max(parseInt(limit as string, 10) || 20, 1);
    const start = (p - 1) * l;
    const paged = result.slice(start, start + l);

    res.json({ total: result.length, page: p, limit: l, data: paged });
  } catch (err) {
    next(err);
  }
}
