import { Router } from "express";
import * as authorCtrl from "../controllers/authorController";
import { validate } from "../middleware/validate";
import { authorSchema, updateAuthorSchema } from "../schemas/authorSchema";

const router = Router();

router.post("/", validate(authorSchema), authorCtrl.createAuthor);
router.get("/", authorCtrl.listAuthors);
router.get("/:id", authorCtrl.getAuthor);
router.put("/:id", validate(updateAuthorSchema), authorCtrl.updateAuthor);
router.delete("/:id", authorCtrl.deleteAuthor);

// list books by author:
router.get("/:id/books", authorCtrl.listBooksByAuthor);

export default router;
