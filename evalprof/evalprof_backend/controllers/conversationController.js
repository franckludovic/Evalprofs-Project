// backend/controllers/conversationController.js
import Conversation from "../models/Conversations.js";
import Message from "../models/Messages.js";

/**
 * Create or retrieve a conversation between two users (lecturers)
 * @route POST /api/conversations
 */
exports.createConversation = async (req, res) => {
  const { senderId, receiverId } = req.body;

  try {
    // Check if a conversation already exists between these two lecturers
    let conversation = await Conversation.findOne({
      members: { $all: [senderId, receiverId] },
    });

    if (!conversation) {
      conversation = new Conversation({
        members: [senderId, receiverId],
        createdAt: new Date(),
      });
      await conversation.save();
    }

    return res.status(200).json(conversation);
  } catch (error) {
    console.error('Error creating conversation:', error);
    return res.status(500).json({ message: 'Internal server error' });
  }
};

/**
 * Get all conversations for a specific user
 * @route GET /api/conversations/:userId
 */
export const getUserConversations = async (req, res) => {
  try {
    const conversations = await Conversation.find({
      members: { $in: [req.params.userId] },
    }).sort({ updatedAt: -1 });

    // For each conversation, fetch last message
    const conversationsWithLastMessage = await Promise.all(
      conversations.map(async (conv) => {
        const lastMessage = await Message.findOne({ conversationId: conv._id })
          .sort({ createdAt: -1 })
          .limit(1);
        return {
          ...conv.toObject(),
          lastMessage: lastMessage || null,
        };
      })
    );

    return res.status(200).json(conversationsWithLastMessage);
  } catch (error) {
    console.error("Error fetching conversations:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
};

/**
 * Get conversation between two users
 * @route GET /api/conversations/find/:firstUserId/:secondUserId
 */
exports.getConversationBetweenUsers = async (req, res) => {
  try {
    const conversation = await Conversation.findOne({
      members: { $all: [req.params.firstUserId, req.params.secondUserId] },
    });

    return res.status(200).json(conversation || null);
  } catch (error) {
    console.error('Error fetching conversation:', error);
    return res.status(500).json({ message: 'Internal server error' });
  }
};
