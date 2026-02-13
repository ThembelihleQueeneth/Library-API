import request from "supertest";
import app from "../src/app";

describe("Books API", () => {
    let authorId: number;

    beforeAll(async () => {
        const res = await request(app)
            .post("/authors")
            .send({ name: "Author for Books", birthYear: 1980 });
        authorId = res.body.id;
    });

    it("should create a new book", async () => {
        const res = await request(app)
            .post("/books")
            .send({
                title: "Test Book",
                authorId: authorId,
                year: 2023,
                description: "A test book description"
            });

        expect(res.status).toBe(201);
        expect(res.body.title).toBe("Test Book");
        expect(res.body.authorId).toBe(authorId);
    });

    it("should return 400 for missing title", async () => {
        const res = await request(app)
            .post("/books")
            .send({
                authorId: authorId,
                year: 2023
            });

        expect(res.status).toBe(400);
    });

    it("should list books with filtering", async () => {
        const res = await request(app).get("/books?q=Test");
        expect(res.status).toBe(200);
        expect(res.body.total).toBeGreaterThan(0);
    });
});
