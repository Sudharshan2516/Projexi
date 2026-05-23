const express = require('express');
const {
  getEvents,
  createEvent,
  registerForEvent,
  unregisterFromEvent,
  getEventRegistrations,
  getUserRegistrations,
  hasUserRegisteredForEvent,
} = require('../controllers/dbController');

const router = express.Router();

// Get all events
router.get('/', async (req, res) => {
  try {
    const limit = parseInt(req.query.limit) || 50;
    const events = await getEvents(limit);
    res.json({ events });
  } catch (error) {
    console.error('Get events error:', error);
    res.status(500).json({ error: error.message || 'Failed to get events' });
  }
});

// Create event
router.post('/', async (req, res) => {
  try {
    const { title, description, date, location, organizer_id } = req.body;
    const event = await createEvent({ title, description, date, location, organizer_id });
    res.status(201).json({ event });
  } catch (error) {
    console.error('Create event error:', error);
    res.status(500).json({ error: error.message || 'Failed to create event' });
  }
});

// Register for event
router.post('/:id/register', async (req, res) => {
  try {
    const { user_id } = req.body;
    const alreadyRegistered = await hasUserRegisteredForEvent(req.params.id, user_id);
    
    if (alreadyRegistered) {
      return res.status(400).json({ error: 'Already registered for this event' });
    }

    const registration = await registerForEvent(req.params.id, user_id);
    res.status(201).json({ registration });
  } catch (error) {
    console.error('Register for event error:', error);
    res.status(500).json({ error: error.message || 'Failed to register for event' });
  }
});

// Unregister from event
router.delete('/:id/register', async (req, res) => {
  try {
    const { user_id } = req.body;
    await unregisterFromEvent(req.params.id, user_id);
    res.json({ message: 'Unregistered from event' });
  } catch (error) {
    console.error('Unregister from event error:', error);
    res.status(500).json({ error: error.message || 'Failed to unregister from event' });
  }
});

// Get event registrations
router.get('/:id/registrations', async (req, res) => {
  try {
    const registrations = await getEventRegistrations(req.params.id);
    res.json({ registrations });
  } catch (error) {
    console.error('Get registrations error:', error);
    res.status(500).json({ error: error.message || 'Failed to get registrations' });
  }
});

// Get user registrations
router.get('/user/:id/registrations', async (req, res) => {
  try {
    const registrations = await getUserRegistrations(req.params.id);
    res.json({ registrations });
  } catch (error) {
    console.error('Get user registrations error:', error);
    res.status(500).json({ error: error.message || 'Failed to get user registrations' });
  }
});

module.exports = router;
