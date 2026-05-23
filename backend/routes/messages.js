const express = require('express');
const {
  getUserConversations,
  getMessages,
  createMessage,
  markMessagesAsRead,
} = require('../controllers/dbController');

const router = express.Router();

// Get user conversations
router.get('/conversations/:userId', async (req, res) => {
  try {
    const conversations = await getUserConversations(req.params.userId);
    res.json({ conversations });
  } catch (error) {
    console.error('Get conversations error:', error);
    res.status(500).json({ error: error.message || 'Failed to get conversations' });
  }
});

// Get messages between two users
router.get('/:userId1/:userId2', async (req, res) => {
  try {
    const messages = await getMessages(req.params.userId1, req.params.userId2);
    res.json({ messages });
  } catch (error) {
    console.error('Get messages error:', error);
    res.status(500).json({ error: error.message || 'Failed to get messages' });
  }
});

// Create message
router.post('/', async (req, res) => {
  try {
    const { sender_id, recipient_id, content } = req.body;
    const message = await createMessage({ sender_id, recipient_id, content });
    res.status(201).json({ message });
  } catch (error) {
    console.error('Create message error:', error);
    res.status(500).json({ error: error.message || 'Failed to create message' });
  }
});

// Mark messages as read
router.put('/mark-read', async (req, res) => {
  try {
    const { senderId, recipientId } = req.body;
    await markMessagesAsRead(senderId, recipientId);
    res.json({ message: 'Messages marked as read' });
  } catch (error) {
    console.error('Mark messages as read error:', error);
    res.status(500).json({ error: error.message || 'Failed to mark messages as read' });
  }
});

module.exports = router;
