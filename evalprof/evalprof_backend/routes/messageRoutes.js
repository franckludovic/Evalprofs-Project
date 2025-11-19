// backend/routes/messageRoutes.js
import express from 'express';
const router = express.Router();

import {
  sendMessage,
  getMessagesByConversation,
  markMessagesAsRead,
} from "../controllers/messageController.js";

// Send a message
router.post('/', sendMessage);

// Get all messages in a conversation
router.get('/:conversationId', getMessagesByConversation);

// Mark all unread messages as read
router.patch('/read/:conversationId/:userId', markMessagesAsRead);

export default router;
