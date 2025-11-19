import mongoose from "mongoose";

const courseSchema = new mongoose.Schema({
  name: { type: String, required: true },
  code: { type: String, required: true },
  lecturer: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  description: String,
  level: String,
}, { timestamps: true });

export default mongoose.model("Course", courseSchema);
