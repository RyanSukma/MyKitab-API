import express from "express";
import { PengarangController } from "../controllers/pengarangController.js";

const router = express.Router();

router.post("/", PengarangController.create);
router.get("/", PengarangController.getAll);
router.get("/:id", PengarangController.getById);
router.put("/:id", PengarangController.update);
router.delete("/:id", PengarangController.remove);

export default router;
