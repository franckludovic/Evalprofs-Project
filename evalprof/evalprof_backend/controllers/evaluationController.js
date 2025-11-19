import Evaluation from "../models/Evaluation.js";
import Course from "../models/Course.js";
import OpenAI from "openai";

const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

// generate evaluation using ai
export const generateEvaluation = async (req, res, next) => {
  try {
    const { courseId, topic } = req.body;
    const course = await Course.findById(courseId);
    if (!course) return res.status(404).json({ message: "Course not found" });

    // ai call
    const prompt = `Generate 5 exam questions for the course ${course.title} on the topic ${topic}.`;
    const response = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [{ role: "user", content: prompt }],
      max_tokens: 300,
    });

    const text = response.choices[0].message.content;
    const questions = text.split("\n").filter((q) => q.trim() !== "");

    const evaluation = await Evaluation.create({
      courseId: course._id,
      topic,
      questions,
    });

    res.status(201).json(evaluation);
  } catch (err) {
    next(err);
  }
};

// list all evaluations
export const getEvaluations = async (_req, res, next) => {
  try {
    const evaluations = await Evaluation.find().populate("courseId", "title");
    res.json(evaluations);
  } catch (err) {
    next(err);
  }
};

// get evaluations by current user
export const getUserEvaluations = async (req, res, next) => {
  try {
    const evaluations = await Evaluation.find({ lecturer: req.user.id }).populate("course", "name");
    res.json(evaluations);
  } catch (err) {
    next(err);
  }
};
