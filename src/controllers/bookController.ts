import { Request, Response, NextFunction } from "express";
import { authors, books, nextBookId } from "../utils/db";
import { Book } from "../models/book";
import { ApiError } from "../utils/ApiError";

// Create book
export function createBook(req: Request, res: Response, next: NextFunction) {
  try {
    const payload = req.body as Partial<Book>;
    // ensure author exists
    const authorExists = authors.some(a => a.id === payload.authorId);
    if (!authorExists) return next(new ApiError(400, "Invalid authorId: author does not exist"));

    // conflict: duplicate title for the same author (simple rule)
    const conflict = books.find(b => b.title.toLowerCase() === payload.title!.toLowerCase() && b.authorId === payload.authorId);
    if (conflict) return next(new ApiError(409, "Book already exists for this author"));

    const newBook: Book = {
      id: nextBookId(),
      title: payload.title!.trim(),
      description: payload.description,
      year: payload.year,
      authorId: payload.authorId!,
      isbn: payload.isbn
    };
    books.push(newBook);
    res.status(201).json(newBook);
  } catch (err) {
    next(err);
  }
}

// List books with filters, search, sort, pagination
export function listBooks(req: Request, res: Response, next: NextFunction) {
  try {
    let result = [...books];
    const { title, author, year, q, sort = "title", order = "asc", page = "1", limit = "20" } = req.query as any;

    if (title) result = result.filter(b => b.title.toLowerCase().includes(String(title).toLowerCase()));
    if (q) {
      const qStr = String(q).toLowerCase();
      result = result.filter(b => b.title.toLowerCase().includes(qStr) || (b.description || "").toLowerCase().includes(qStr));
    }
    if (author) {
      // author can be author id or name fragment
      const a = String(author);
      const byId = Number(a);
      if (!Number.isNaN(byId)) {
        result = result.filter(b => b.authorId === byId);
      } else {
        const nameFragment = a.toLowerCase();
        const matchingAuthorIds = authors.filter(a => a.name.toLowerCase().includes(nameFragment)).map(a => a.id);
        result = result.filter(b => matchingAuthorIds.includes(b.authorId));
      }
    }
    if (year) result = result.filter(b => b.year === Number(year));

    // attach optional author name to response? We'll return book objects as-is. Client can call /authors/:id if they need author details.

    // sort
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

// Get book by id
export function getBook(req: Request, res: Response, next: NextFunction) {
  try {
    const id = Number(req.params.id);
    const book = books.find(b => b.id === id);
    if (!book) return next(new ApiError(404, "Book not found"));
    res.json(book);
  } catch (err) {
    next(err);
  }
}

// Update book
export function updateBook(req: Request, res: Response, next: NextFunction) {
  try {
    const id = Number(req.params.id);
    const book = books.find(b => b.id === id);
    if (!book) return next(new ApiError(404, "Book not found"));
    const payload = req.body as Partial<Book>;

    if (payload.authorId !== undefined) {
      const exists = authors.some(a => a.id === payload.authorId);
      if (!exists) return next(new ApiError(400, "Invalid authorId: author does not exist"));
      book.authorId = payload.authorId;
    }
    if (payload.title) {
      // check duplicate title for same author
      const conflict = books.find(b => b.id !== id && b.title.toLowerCase() === payload.title!.toLowerCase() && b.authorId === (payload.authorId ?? book.authorId));
      if (conflict) return next(new ApiError(409, "Another book with the same title exists for that author"));
      book.title = payload.title;
    }
    if (payload.description !== undefined) book.description = payload.description;
    if (payload.year !== undefined) book.year = payload.year;
    if (payload.isbn !== undefined) book.isbn = payload.isbn;

    res.json(book);
  } catch (err) {
    next(err);
  }
}

// Delete book
export function deleteBook(req: Request, res: Response, next: NextFunction) {
  try {
    const id = Number(req.params.id);
    const idx = books.findIndex(b => b.id === id);
    if (idx === -1) return next(new ApiError(404, "Book not found"));
    books.splice(idx, 1);
    res.status(204).send();
  } catch (err) {
    next(err);
  }
}
