// backend/routes/conversations.js
import express from "express";
import Conversation from "../models/Conversations.js";

const router = express.Router();
// ✅ Create new conversation between two users
router.post('/', async (req, res) => {
  const { senderId, receiverId } = req.body;

  try {
    // Check if conversation already exists
    const existingConversation = await Conversation.findOne({
      members: { $all: [senderId, receiverId] }
    })
    .populate('members')
    .populate('lastMessage');

    if (existingConversation) {
      return res.status(200).json(existingConversation);
    }

    const newConversation = new Conversation({
      members: [senderId, receiverId]
    });

    const savedConversation = await newConversation.save();
    res.status(201).json(savedConversation);
  } catch (err) {
    console.error('Error creating conversation:', err);
    res.status(500).json({ message: 'Server error while creating conversation' });
  }
});

// ✅ Get all conversations of a user
router.get('/:userId', async (req, res) => {
  try {
    const conversations = await Conversation.find({
      members: { $in: [req.params.userId] }
    });

    res.status(200).json(conversations);
  } catch (err) {
    console.error('Error fetching conversations:', err);
    res.status(500).json({ message: 'Server error while fetching conversations' });
  }
});

// ✅ Get conversation between two specific users
router.get('/find/:firstUserId/:secondUserId', async (req, res) => {
  try {
    const conversation = await Conversation.findOne({
      members: { $all: [req.params.firstUserId, req.params.secondUserId] },
    })
    // To be verified
    .populate({ path: 'lastMessage', populate: { path: 'senderId' } })
    .sort({ updatedAt: -1 });

    if (!conversation) {
      return res.status(404).json({ message: 'Conversation not found' });
    }

    res.status(200).json(conversation);
  } catch (err) {
    console.error('Error fetching conversation:', err);
    res.status(500).json({ message: 'Server error while fetching conversation' });
  }
});

export default router;
