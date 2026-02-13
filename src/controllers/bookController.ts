import { Request, Response, NextFunction } from "express";
import { bookService } from "../services/bookService";

export function createBook(req: Request, res: Response, next: NextFunction) {
  try {
    const book = bookService.create(req.body);
    res.status(201).json(book);
  } catch (err) {
    next(err);
  }
}

export function listBooks(req: Request, res: Response, next: NextFunction) {
  try {
    const result = bookService.list(req.query);
    res.json(result);
  } catch (err) {
    next(err);
  }
}

export function getBook(req: Request, res: Response, next: NextFunction) {
  try {
    const book = bookService.getById(Number(req.params.id));
    res.json(book);
  } catch (err) {
    next(err);
  }
}

export function updateBook(req: Request, res: Response, next: NextFunction) {
  try {
    const book = bookService.update(Number(req.params.id), req.body);
    res.json(book);
  } catch (err) {
    next(err);
  }
}

export function deleteBook(req: Request, res: Response, next: NextFunction) {
  try {
    bookService.delete(Number(req.params.id));
    res.status(204).send();
  } catch (err) {
    next(err);
  }
}
