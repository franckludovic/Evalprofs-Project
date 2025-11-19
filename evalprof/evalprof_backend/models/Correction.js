import mongoose from "mongoose";

const correctionSchema = new mongoose.Schema({
  evaluation: { type: mongoose.Schema.Types.ObjectId, ref: "Evaluation", required: true },
  student: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  answers: [{ questionId: String, answer: String }],
  score: Number,
}, { timestamps: true });

export default mongoose.model("Correction", correctionSchema);
