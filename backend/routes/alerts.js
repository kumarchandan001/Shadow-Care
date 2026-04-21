const express = require('express');
const Alert = require('../models/Alert');
const authMiddleware = require('../middleware/auth');

const router = express.Router();

// All routes require authentication
router.use(authMiddleware);

/**
 * GET /api/alerts
 * Get all alerts for the authenticated user.
 * Supports optional ?type=warning|critical and ?resolved=true|false query params.
 */
router.get('/', async (req, res) => {
  try {
    const filter = { userId: req.user.id };

    // Optional type filter
    if (req.query.type) {
      filter.type = req.query.type;
    }

    // Optional resolved filter
    if (req.query.resolved !== undefined) {
      filter.resolved = req.query.resolved === 'true';
    }

    const alerts = await Alert.find(filter)
      .populate('parentId', 'name')
      .populate('scheduleId', 'taskName taskType scheduledTime')
      .sort({ createdAt: -1 });

    res.json(alerts);
  } catch (error) {
    console.error('Get alerts error:', error.message);
    res.status(500).json({ message: 'Server error while fetching alerts.' });
  }
});

/**
 * PATCH /api/alerts/:id/resolve
 * Mark an alert as resolved.
 */
router.patch('/:id/resolve', async (req, res) => {
  try {
    const alert = await Alert.findOneAndUpdate(
      { _id: req.params.id, userId: req.user.id },
      { resolved: true },
      { new: true }
    );

    if (!alert) {
      return res.status(404).json({ message: 'Alert not found.' });
    }

    res.json({
      message: 'Alert resolved.',
      alert,
    });
  } catch (error) {
    console.error('Resolve alert error:', error.message);
    res.status(500).json({ message: 'Server error while resolving alert.' });
  }
});

module.exports = router;
