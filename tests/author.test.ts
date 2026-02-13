import request from "supertest";
import app from "../src/app";
import fs from "fs";
import path from "path";

const DB_FILE = path.join(__dirname, "../data/db.json");

describe("Authors API", () => {
    beforeAll(() => {
        // Reset DB for tests
        if (fs.existsSync(DB_FILE)) {
            fs.unlinkSync(DB_FILE);
        }
    });

    it("should create a new author", async () => {
        const res = await request(app)
            .post("/authors")
            .send({
                name: "J.K. Rowling",
                birthYear: 1965,
                bio: "Author of Harry Potter"
            });

        expect(res.status).toBe(201);
        expect(res.body.name).toBe("J.K. Rowling");
        expect(res.body.id).toBeDefined();
    });

    it("should return 400 for invalid author data", async () => {
        const res = await request(app)
            .post("/authors")
            .send({
                name: "", // Invalid
                birthYear: 100 // Invalid
            });

        expect(res.status).toBe(400);
        expect(res.body.message).toBe("Validation Error");
    });

    it("should list authors", async () => {
        const res = await request(app).get("/authors");
        expect(res.status).toBe(200);
        expect(res.body.data.length).toBeGreaterThan(0);
    });
});
