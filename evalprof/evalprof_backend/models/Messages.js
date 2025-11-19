// backend/models/Message.js
import mongoose from "mongoose";

const Schema = mongoose.Schema;
const MessageSchema = new Schema({
  conversationId: { type: Schema.Types.ObjectId, ref: 'Conversation' },
  senderId: { type: Schema.Types.ObjectId, ref: 'User' },
  text: String,
  read: { type: Boolean, default: false },
}, { timestamps: true });

export default mongoose.model('Message', MessageSchema);