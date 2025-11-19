import express from "express";
import { createCourse, getCourses, getCourse, updateCourse, deleteCourse, getUserCourses } from "../controllers/courseController.js";
import { protect } from "../middleware/auth.js";

const router = express.Router();

router.route("/")
.get(protect, getCourses)
.post(protect, createCourse);

router.get("/user", protect, getUserCourses);

router.route("/:id")
.get(protect, getCourse)
.put(protect, updateCourse)
.delete(protect, deleteCourse);

export default router;
