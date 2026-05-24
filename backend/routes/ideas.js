const express = require('express');
const {
  getIdeas,
  getIdeasByEntrepreneur,
  createIdea,
  getIdeaById,
  updateIdea,
  deleteIdea,
} = require('../controllers/dbController');

const router = express.Router();

// Get all ideas
router.get('/', async (req, res) => {
  try {
    const limit = parseInt(req.query.limit) || 50;
    const entrepreneurId = req.query.entrepreneur_id;
    
    let ideas;
    if (entrepreneurId) {
      ideas = await getIdeasByEntrepreneur(entrepreneurId, limit);
    } else {
      ideas = await getIdeas(limit);
    }
    
    res.json({ ideas });
  } catch (error) {
    console.error('Get ideas error:', error);
    res.status(500).json({ error: error.message || 'Failed to get ideas' });
  }
});

// Get idea by ID
router.get('/:id', async (req, res) => {
  try {
    const idea = await getIdeaById(req.params.id);
    
    if (!idea) {
      return res.status(404).json({ error: 'Idea not found' });
    }

    res.json({ idea });
  } catch (error) {
    console.error('Get idea error:', error);
    res.status(500).json({ error: error.message || 'Failed to get idea' });
  }
});

// Create idea
router.post('/', async (req, res) => {
  try {
    const { title, industry, funding_goal, description, entrepreneur_id } = req.body;
    const idea = await createIdea({
      title,
      industry,
      funding_goal,
      description,
      entrepreneur_id,
    });
    res.status(201).json({ idea });
  } catch (error) {
    console.error('Create idea error:', error);
    res.status(500).json({ error: error.message || 'Failed to create idea' });
  }
});

// Update idea
router.put('/:id', async (req, res) => {
  try {
    const updated = await updateIdea(req.params.id, req.body);
    
    if (!updated) {
      return res.status(404).json({ error: 'Idea not found' });
    }

    res.json({ idea: updated });
  } catch (error) {
    console.error('Update idea error:', error);
    res.status(500).json({ error: error.message || 'Failed to update idea' });
  }
});

// Delete idea
router.delete('/:id', async (req, res) => {
  try {
    const deleted = await deleteIdea(req.params.id);
    
    if (!deleted) {
      return res.status(404).json({ error: 'Idea not found' });
    }

    res.json({ message: 'Idea deleted' });
  } catch (error) {
    console.error('Delete idea error:', error);
    res.status(500).json({ error: error.message || 'Failed to delete idea' });
  }
});

module.exports = router;
