const express = require('express');
const Schedule = require('../models/Schedule');
const Alert = require('../models/Alert');
const Response = require('../models/Response');
const authMiddleware = require('../middleware/auth');

const router = express.Router();

// All routes require authentication
router.use(authMiddleware);

/**
 * GET /api/dashboard
 * Returns an aggregated dashboard view with:
 *  - Today's task counts (completed, missed, pending)
 *  - Recent alerts
 *  - Recent activity log (responses)
 *  - Today's schedules with status
 */
router.get('/', async (req, res) => {
  try {
    const userId = req.user.id;
    const today = new Date().toISOString().split('T')[0];

    // Get today's schedules
    const schedules = await Schedule.find({
      userId,
      scheduleDate: today,
    })
      .populate('parentId', 'name age')
      .sort({ scheduledTime: 1 });

    // Count statuses
    const statusCounts = {
      completed: 0,
      missed: 0,
      pending: 0,
      total: schedules.length,
    };

    schedules.forEach((s) => {
      if (statusCounts[s.status] !== undefined) {
        statusCounts[s.status]++;
      }
    });

    // Get recent alerts (last 10)
    const alerts = await Alert.find({ userId })
      .populate('parentId', 'name')
      .sort({ createdAt: -1 })
      .limit(10);

    // Get recent activity log (last 15 responses)
    const activityLog = await Response.find({ userId })
      .populate({
        path: 'scheduleId',
        select: 'taskName taskType scheduledTime parentId',
        populate: { path: 'parentId', select: 'name' },
      })
      .sort({ respondedAt: -1 })
      .limit(15);

    res.json({
      today,
      statusCounts,
      schedules,
      alerts,
      activityLog,
    });
  } catch (error) {
    console.error('Dashboard error:', error.message);
    res.status(500).json({ message: 'Server error while loading dashboard.' });
  }
});

module.exports = router;
