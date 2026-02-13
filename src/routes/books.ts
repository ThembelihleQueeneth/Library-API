import { Router } from "express";
import * as bookCtrl from "../controllers/bookController";
import { validate } from "../middleware/validate";
import { bookSchema, updateBookSchema } from "../schemas/bookSchema";

const router = Router();

router.post("/", validate(bookSchema), bookCtrl.createBook);
router.get("/", bookCtrl.listBooks);
router.get("/:id", bookCtrl.getBook);
router.put("/:id", validate(updateBookSchema), bookCtrl.updateBook);
router.delete("/:id", bookCtrl.deleteBook);

export default router;
