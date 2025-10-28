import { Request, Response, NextFunction } from "express";
import { ApiError } from "../utils/ApiError";

// Validation middleware factory for authors and books
export function validateAuthor(req: Request, res: Response, next: NextFunction) {
  const { name, birthYear } = req.body;
  if (!name || typeof name !== "string" || name.trim() === "") {
    return next(new ApiError(400, "Invalid author: 'name' is required and must be a non-empty string"));
  }
  if (birthYear !== undefined && typeof birthYear !== "number") {
    return next(new ApiError(400, "Invalid author: 'birthYear' must be a number if provided"));
  }
  next();
}

export function validateBook(req: Request, res: Response, next: NextFunction) {
  const { title, authorId, year } = req.body;
  if (!title || typeof title !== "string" || title.trim() === "") {
    return next(new ApiError(400, "Invalid book: 'title' is required and must be a non-empty string"));
  }
  if (authorId === undefined || typeof authorId !== "number") {
    return next(new ApiError(400, "Invalid book: 'authorId' is required and must be a number"));
  }
  if (year !== undefined && typeof year !== "number") {
    return next(new ApiError(400, "Invalid book: 'year' must be a number if provided"));
  }
  next();
}
