import mongoose from "mongoose";

const evaluationSchema = new mongoose.Schema({
  course: { type: mongoose.Schema.Types.ObjectId, ref: "Course", required: true },
  lecturer: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  questions: [{ question: String, options: [String], answer: String }],
}, { timestamps: true });

export default mongoose.model("Evaluation", evaluationSchema);
