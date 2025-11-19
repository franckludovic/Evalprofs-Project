import express from "express";
import { getUsers, getUser, getCurrentUser } from "../controllers/userController.js";
import { protect } from "../middleware/auth.js";

const router = express.Router();

router.get("/", getUsers);
router.get("/me", protect, getCurrentUser);
router.get("/:id", getUser);

export default router;
