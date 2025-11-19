import express from "express";
import { createCorrection, getCorrections, getUserCorrections } from "../controllers/correctionController.js";
import { protect } from "../middleware/auth.js";

const router = express.Router();

router.post("/", protect, createCorrection);
router.get("/:evaluationId", protect, getCorrections);
router.get("/user", protect, getUserCorrections);

export default router;
