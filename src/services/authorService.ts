import { authors, nextAuthorId, books, persist } from "../utils/db";
import { Author } from "../models/author";
import { ApiError } from "../utils/ApiError";

export const authorService = {
    create(payload: Partial<Author>): Author {
        const existing = authors.find(a => a.name.toLowerCase() === (payload.name || "").toLowerCase());
        if (existing) {
            throw new ApiError(409, "Author already exists");
        }
        const newAuthor: Author = {
            id: nextAuthorId(),
            name: payload.name!.trim(),
            bio: payload.bio,
            birthYear: payload.birthYear
        };
        authors.push(newAuthor);
        persist();
        return newAuthor;
    },

    list(query: any) {
        let result = [...authors];
        const { q, sort = "name", order = "asc", page = "1", limit = "20" } = query;

        if (q) {
            const qStr = String(q).toLowerCase();
            result = result.filter(a => a.name.toLowerCase().includes(qStr) || (a.bio || "").toLowerCase().includes(qStr));
        }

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

    getById(id: number): Author {
        const author = authors.find(a => a.id === id);
        if (!author) throw new ApiError(404, "Author not found");
        return author;
    },

    update(id: number, payload: Partial<Author>): Author {
        const author = this.getById(id);
        if (payload.name) {
            const conflict = authors.find(a => a.id !== id && a.name.toLowerCase() === payload.name!.toLowerCase());
            if (conflict) throw new ApiError(409, "Another author with this name already exists");
            author.name = payload.name;
        }
        if (payload.bio !== undefined) author.bio = payload.bio;
        if (payload.birthYear !== undefined) author.birthYear = payload.birthYear;
        persist();
        return author;
    },

    delete(id: number): void {
        const idx = authors.findIndex(a => a.id === id);
        if (idx === -1) throw new ApiError(404, "Author not found");

        for (let i = books.length - 1; i >= 0; i--) {
            if (books[i].authorId === id) books.splice(i, 1);
        }
        authors.splice(idx, 1);
        persist();
    }
};
