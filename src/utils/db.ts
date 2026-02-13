import { Author } from "../models/author";
import { Book } from "../models/book";
import fs from "fs";
import path from "path";

const DB_FILE = path.join(__dirname, "../../data/db.json");

interface DbSchema {
  authors: Author[];
  books: Book[];
  authorIdCounter: number;
  bookIdCounter: number;
}

let db: DbSchema = {
  authors: [],
  books: [],
  authorIdCounter: 1,
  bookIdCounter: 1
};

function ensureDbDir() {
  const dir = path.dirname(DB_FILE);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
}

function loadDb() {
  ensureDbDir();
  if (fs.existsSync(DB_FILE)) {
    try {
      const data = fs.readFileSync(DB_FILE, "utf-8");
      db = JSON.parse(data);
    } catch (err) {
      console.error("Error loading DB file, starting with empty data", err);
    }
  }
}

function saveDb() {
  ensureDbDir();
  try {
    fs.writeFileSync(DB_FILE, JSON.stringify(db, null, 2), "utf-8");
  } catch (err) {
    console.error("Error saving DB file", err);
  }
}

loadDb();

export const authors: Author[] = db.authors;
export const books: Book[] = db.books;

export function nextAuthorId(): number {
  const id = db.authorIdCounter++;
  saveDb();
  return id;
}

export function nextBookId(): number {
  const id = db.bookIdCounter++;
  saveDb();
  return id;
}

export function persist(): void {
  saveDb();
}
