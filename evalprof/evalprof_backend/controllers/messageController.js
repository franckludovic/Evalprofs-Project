// backend/controllers/messageController.js
import Conversation from "../models/Conversations.js";
import Message from "../models/Messages.js";

/**
 * Send (create) a new message
 * @route POST /api/messages
 */
export const sendMessage = async (req, res) => {
  const { conversationId, sender, text } = req.body;

  try {
    const newMessage = new Message({
      conversationId,
      sender,
      text,
    });

    const savedMessage = await newMessage.save();

    // Update conversation timestamp for sorting
    await Conversation.findByIdAndUpdate(conversationId, { updatedAt: new Date() });

    return res.status(201).json(savedMessage);
  } catch (error) {
    console.error('Error sending message:', error);
    return res.status(500).json({ message: 'Internal server error' });
  }
};

/**
 * Get all messages in a specific conversation
 * @route GET /api/messages/:conversationId
 */
export const getMessagesByConversation = async (req, res) => {
  try {
    const messages = await Message.find({
      conversationId: req.params.conversationId,
    }).sort({ createdAt: 1 });

    return res.status(200).json(messages);
  } catch (error) {
    console.error('Error fetching messages:', error);
    return res.status(500).json({ message: 'Internal server error' });
  }
};

/**
 * Mark all messages in a conversation as read by a specific user
 * @route PATCH /api/messages/read/:conversationId/:userId
 */
export const markMessagesAsRead = async (req, res) => {
  try {
    const { conversationId, userId } = req.params;

    await Message.updateMany(
      { conversationId, sender: { $ne: userId }, isRead: false },
      { $set: { isRead: true } }
    );

    return res.status(200).json({ message: 'Messages marked as read' });
  } catch (error) {
    console.error('Error marking messages as read:', error);
    return res.status(500).json({ message: 'Internal server error' });
  }
};
