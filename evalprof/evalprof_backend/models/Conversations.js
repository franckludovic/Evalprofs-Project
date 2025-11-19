// backend/models/Conversation.js
import mongoose from "mongoose";

const ConversationSchema = mongoose.Schema({
  participants: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User'}],
  lastMessage: { type: mongoose.Schema.Types.ObjectId, ref: 'Message'},
}, { timestamps: true });

export default mongoose.model('Conversations', ConversationSchema);
