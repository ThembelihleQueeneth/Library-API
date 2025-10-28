import { Router } from "express";
import * as bookCtrl from "../controllers/bookController";
import { validateBook } from "../middleware/validation"

const router = Router();

router.post("/", validateBook, bookCtrl.createBook);
router.get("/", bookCtrl.listBooks);
router.get("/:id", bookCtrl.getBook);
router.put("/:id", validateBook, bookCtrl.updateBook);
router.delete("/:id", bookCtrl.deleteBook);

export default router;
