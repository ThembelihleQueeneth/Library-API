import { Author } from "../models/author";
import { Book } from "../models/book";

let authorIdCounter = 1;
let bookIdCounter = 1;

export const authors: Author[] = [];
export const books: Book[] = [];

export function nextAuthorId(): number {
  return authorIdCounter++;
}
export function nextBookId(): number {
  return bookIdCounter++;
}
