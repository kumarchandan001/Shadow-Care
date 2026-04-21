const express = require('express');
const { processResponse } = require('../services/decisionEngine');
const authMiddleware = require('../middleware/auth');

const router = express.Router();

// All routes require authentication
router.use(authMiddleware);

/**
 * POST /api/responses
 * Submit a response ("taken" or "not_taken") for a specific schedule.
 * This triggers the decision engine to update status and create alerts.
 */
router.post('/', async (req, res) => {
  try {
    const { scheduleId, response } = req.body;

    if (!scheduleId || !response) {
      return res.status(400).json({ message: 'scheduleId and response are required.' });
    }

    if (!['taken', 'not_taken'].includes(response)) {
      return res.status(400).json({ message: 'Response must be "taken" or "not_taken".' });
    }

    // Process through the decision engine
    const result = await processResponse(scheduleId, req.user.id, response);

    res.json({
      message: response === 'taken'
        ? '✅ Task marked as completed!'
        : '⚠️ Alert has been raised.',
      schedule: result.schedule,
      response: result.response,
    });
  } catch (error) {
    console.error('Response error:', error.message);
    res.status(500).json({ message: 'Server error while processing response.' });
  }
});

module.exports = router;
