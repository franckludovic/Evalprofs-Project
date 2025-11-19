import express from "express";
import { generateEvaluation, getEvaluations, getUserEvaluations } from "../controllers/evaluationController.js";
import { protect } from "../middleware/auth.js";

const router = express.Router();

router.post("/", protect, generateEvaluation);
router.get("/", protect, getEvaluations);
router.get("/user", protect, getUserEvaluations);

export default router;
