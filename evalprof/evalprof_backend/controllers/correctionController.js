import Correction from "../models/Correction.js";
import Evaluation from "../models/Evaluation.js";

// create correction
export const createCorrection = async (req, res, next) => {
  try {
    const { evaluationId, answerKey, notes } = req.body;
    const evaluation = await Evaluation.findById(evaluationId);
    if (!evaluation) return res.status(404).json({ message: "Evaluation not found" });

    const correction = await Correction.create({ evaluationId, answerKey, notes });
    res.status(201).json(correction);
  } catch (err) {
    next(err);
  }
};

// list corrections
export const getCorrections = async (req, res, next) => {
  try {
    const corrections = await Correction.find({ evaluationId: req.params.evaluationId });
    res.json(corrections);
  } catch (err) {
    next(err);
  }
};

// get corrections by current user
export const getUserCorrections = async (req, res, next) => {
  try {
    const corrections = await Correction.find({ student: req.user.id }).populate("evaluation", "questions");
    res.json(corrections);
  } catch (err) {
    next(err);
  }
};
