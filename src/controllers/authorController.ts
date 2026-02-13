import { Request, Response, NextFunction } from "express";
import { authorService } from "../services/authorService";
import { bookService } from "../services/bookService";

export function createAuthor(req: Request, res: Response, next: NextFunction) {
  try {
    const author = authorService.create(req.body);
    res.status(201).json(author);
  } catch (err) {
    next(err);
  }
}

export function listAuthors(req: Request, res: Response, next: NextFunction) {
  try {
    const result = authorService.list(req.query);
    res.json(result);
  } catch (err) {
    next(err);
  }
}

export function getAuthor(req: Request, res: Response, next: NextFunction) {
  try {
    const author = authorService.getById(Number(req.params.id));
    res.json(author);
  } catch (err) {
    next(err);
  }
}

export function updateAuthor(req: Request, res: Response, next: NextFunction) {
  try {
    const author = authorService.update(Number(req.params.id), req.body);
    res.json(author);
  } catch (err) {
    next(err);
  }
}

export function deleteAuthor(req: Request, res: Response, next: NextFunction) {
  try {
    authorService.delete(Number(req.params.id));
    res.status(204).send();
  } catch (err) {
    next(err);
  }
}

export function listBooksByAuthor(req: Request, res: Response, next: NextFunction) {
  try {
    const result = bookService.listByAuthor(Number(req.params.id), req.query);
    res.json(result);
  } catch (err) {
    next(err);
  }
}
