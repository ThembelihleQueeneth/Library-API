import { authors, books, nextBookId, persist } from "../utils/db";
import { Book } from "../models/book";
import { ApiError } from "../utils/ApiError";

export const bookService = {
    create(payload: Partial<Book>): Book {
        const authorExists = authors.some(a => a.id === payload.authorId);
        if (!authorExists) throw new ApiError(400, "Invalid authorId: author does not exist");

        const conflict = books.find(b => b.title.toLowerCase() === payload.title!.toLowerCase() && b.authorId === payload.authorId);
        if (conflict) throw new ApiError(409, "Book already exists for this author");

        const newBook: Book = {
            id: nextBookId(),
            title: payload.title!.trim(),
            description: payload.description,
            year: payload.year,
            authorId: payload.authorId!,
            isbn: payload.isbn
        };
        books.push(newBook);
        persist();
        return newBook;
    },

    list(query: any) {
        let result = [...books];
        const { title, author, year, q, sort = "title", order = "asc", page = "1", limit = "20" } = query;

        if (title) result = result.filter(b => b.title.toLowerCase().includes(String(title).toLowerCase()));
        if (q) {
            const qStr = String(q).toLowerCase();
            result = result.filter(b => b.title.toLowerCase().includes(qStr) || (b.description || "").toLowerCase().includes(qStr));
        }
        if (author) {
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

        return { total: result.length, page: p, limit: l, data: paged };
    },

    getById(id: number): Book {
        const book = books.find(b => b.id === id);
        if (!book) throw new ApiError(404, "Book not found");
        return book;
    },

    update(id: number, payload: Partial<Book>): Book {
        const book = this.getById(id);

        if (payload.authorId !== undefined) {
            const exists = authors.some(a => a.id === payload.authorId);
            if (!exists) throw new ApiError(400, "Invalid authorId: author does not exist");
            book.authorId = payload.authorId;
        }
        if (payload.title) {
            const conflict = books.find(b => b.id !== id && b.title.toLowerCase() === payload.title!.toLowerCase() && b.authorId === (payload.authorId ?? book.authorId));
            if (conflict) throw new ApiError(409, "Another book with the same title exists for that author");
            book.title = payload.title;
        }
        if (payload.description !== undefined) book.description = payload.description;
        if (payload.year !== undefined) book.year = payload.year;
        if (payload.isbn !== undefined) book.isbn = payload.isbn;

        persist();
        return book;
    },

    delete(id: number): void {
        const idx = books.findIndex(b => b.id === id);
        if (idx === -1) throw new ApiError(404, "Book not found");
        books.splice(idx, 1);
        persist();
    },

    listByAuthor(authorId: number, query: any) {
        const authorExists = authors.some(a => a.id === authorId);
        if (!authorExists) throw new ApiError(404, "Author not found");

        let result = books.filter(b => b.authorId === authorId);
        const { q, year, sort = "title", order = "asc", page = "1", limit = "20" } = query;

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

        return { total: result.length, page: p, limit: l, data: paged };
    }
};
