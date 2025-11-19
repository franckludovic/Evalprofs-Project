import express from "express";
import { sendRequest, acceptRequest, getFriends, getRecentFriends } from "../controllers/friendController.js";
import { protect } from "../middleware/auth.js";

const router = express.Router();

router.post("/request", protect, sendRequest);
router.put("/accept/:id", protect, acceptRequest);
router.get("/", protect, getFriends);
router.get("/recent", protect, getRecentFriends);

export default router;
