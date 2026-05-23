const express = require('express');
const {
  getInvestmentsByIdea,
  getInvestmentsByInvestor,
  createInvestment,
  getInvestmentById,
} = require('../controllers/dbController');

const router = express.Router();

// Get investments by idea
router.get('/idea/:ideaId', async (req, res) => {
  try {
    const investments = await getInvestmentsByIdea(req.params.ideaId);
    res.json({ investments });
  } catch (error) {
    console.error('Get investments by idea error:', error);
    res.status(500).json({ error: error.message || 'Failed to get investments' });
  }
});

// Get investments by investor
router.get('/investor/:investorId', async (req, res) => {
  try {
    const investments = await getInvestmentsByInvestor(req.params.investorId);
    res.json({ investments });
  } catch (error) {
    console.error('Get investments by investor error:', error);
    res.status(500).json({ error: error.message || 'Failed to get investments' });
  }
});

// Get investment by ID
router.get('/:id', async (req, res) => {
  try {
    const investment = await getInvestmentById(req.params.id);
    
    if (!investment) {
      return res.status(404).json({ error: 'Investment not found' });
    }

    res.json({ investment });
  } catch (error) {
    console.error('Get investment error:', error);
    res.status(500).json({ error: error.message || 'Failed to get investment' });
  }
});

// Create investment
router.post('/', async (req, res) => {
  try {
    const { idea_id, investor_id, amount } = req.body;
    const investment = await createInvestment({ idea_id, investor_id, amount });
    res.status(201).json({ investment });
  } catch (error) {
    console.error('Create investment error:', error);
    res.status(500).json({ error: error.message || 'Failed to create investment' });
  }
});

module.exports = router;
