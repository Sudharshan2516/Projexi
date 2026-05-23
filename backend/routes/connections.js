const express = require('express');
const {
  getConnections,
  createConnection,
  updateConnectionStatus,
  deleteConnection,
} = require('../controllers/dbController');

const router = express.Router();

// Get connections for a user
router.get('/:userId', async (req, res) => {
  try {
    const connections = await getConnections(req.params.userId);
    res.json({ connections });
  } catch (error) {
    console.error('Get connections error:', error);
    res.status(500).json({ error: error.message || 'Failed to get connections' });
  }
});

// Create connection request
router.post('/', async (req, res) => {
  try {
    const { requester_id, recipient_id } = req.body;
    const connection = await createConnection({ requester_id, recipient_id });
    res.status(201).json({ connection });
  } catch (error) {
    console.error('Create connection error:', error);
    res.status(500).json({ error: error.message || 'Failed to create connection' });
  }
});

// Update connection status
router.put('/:id/status', async (req, res) => {
  try {
    const { status } = req.body;
    const updated = await updateConnectionStatus(req.params.id, status);
    
    if (!updated) {
      return res.status(404).json({ error: 'Connection not found' });
    }

    res.json({ connection: updated });
  } catch (error) {
    console.error('Update connection status error:', error);
    res.status(500).json({ error: error.message || 'Failed to update connection status' });
  }
});

// Delete connection
router.delete('/:id', async (req, res) => {
  try {
    const deleted = await deleteConnection(req.params.id);
    
    if (!deleted) {
      return res.status(404).json({ error: 'Connection not found' });
    }

    res.json({ message: 'Connection deleted' });
  } catch (error) {
    console.error('Delete connection error:', error);
    res.status(500).json({ error: error.message || 'Failed to delete connection' });
  }
});

module.exports = router;
