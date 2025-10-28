import express from "express";
import bodyParser from "body-parser";
import authorRoutes from "./routes/authors";
import bookRoutes from "./routes/books";
import { logger } from "./middleware/logger";
import { errorHandler } from "./middleware/errorHandler";

const app = express();

// middleware
app.use(bodyParser.json());
app.use(logger);

// routes
app.use("/authors", authorRoutes);
app.use("/books", bookRoutes);

app.get("/", (req, res) => res.json({ message: "Library API", status: "ok" }));

app.use(errorHandler);

export default app;
