import Course from "../models/Course.js";

/**
 * Create a new course
 */
export const createCourse = async (req, res, next) => {
  try {
    const { title, level, description } = req.body;

    if (!title || !level) {
      return res.status(400).json({ message: "Title and level are required" });
    }

    const course = await Course.create({
      title,
      level,
      description,
      ownerId: req.user.id,
    });

    res.status(201).json(course);
  } catch (err) {
    next(err);
  }
};

/**
 * Get all courses (public or admin view)
 */
export const getCourses = async (_req, res, next) => {
  try {
    const courses = await Course.find().populate("ownerId", "name email");
    res.json(courses);
  } catch (err) {
    next(err);
  }
};

/**
 * Get courses owned by current user
 */
export const getUserCourses = async (req, res, next) => {
  try {
    const courses = await Course.find({ ownerId: req.user.id }).populate("ownerId", "name email");
    res.json(courses);
  } catch (err) {
    next(err);
  }
};

/**
 * Get one course by ID
 */
export const getCourse = async (req, res, next) => {
  try {
    const course = await Course.findById(req.params.id).populate(
      "ownerId",
      "name email"
    );
    if (!course)
      return res.status(404).json({ message: "Course not found" });
    res.json(course);
  } catch (err) {
    next(err);
  }
};

/**
 * Update a course (only owner can update)
 */
export const updateCourse = async (req, res, next) => {
  try {
    const { title, level, description } = req.body;
    const course = await Course.findById(req.params.id);

    if (!course) {
      return res.status(404).json({ message: "Course not found" });
    }

    // Check ownership
    if (course.ownerId.toString() !== req.user.id.toString()) {
      return res.status(403).json({ message: "Not authorized to update this course" });
    }

    // Update fields conditionally
    if (title) course.title = title;
    if (level) course.level = level;
    if (description) course.description = description;

    const updated = await course.save();

    res.status(200).json(updated);
  } catch (err) {
    next(err);
  }
};

/**
 * Delete a course (only owner can delete)
 */
export const deleteCourse = async (req, res, next) => {
  try {
    const course = await Course.findById(req.params.id);

    if (!course) {
      return res.status(404).json({ message: "Course not found" });
    }

    // Check ownership
    if (course.ownerId.toString() !== req.user.id.toString()) {
      return res.status(403).json({ message: "Not authorized to delete this course" });
    }

    await course.deleteOne();

    res.json({ message: "Course deleted successfully" });
  } catch (err) {
    next(err);
  }
};
