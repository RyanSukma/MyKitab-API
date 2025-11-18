import express from "express";
import { KitabController } from "../controllers/kitabController.js";

const router = express.Router();

router.post("/", KitabController.create);
router.get("/", KitabController.getAll);
router.get("/:id", KitabController.getById);
router.put("/:id", KitabController.update);
router.delete("/:id", KitabController.remove);

export default router;
