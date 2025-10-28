import { Router } from "express";
import * as authorCtrl from "../controllers/authorController";
import { validateAuthor } from "../middleware/validation";

const router = Router();

router.post("/", validateAuthor, authorCtrl.createAuthor);
router.get("/", authorCtrl.listAuthors);
router.get("/:id", authorCtrl.getAuthor);
router.put("/:id", validateAuthor, authorCtrl.updateAuthor);
router.delete("/:id", authorCtrl.deleteAuthor);

// list books by author:
router.get("/:id/books", authorCtrl.listBooksByAuthor);

export default router;
