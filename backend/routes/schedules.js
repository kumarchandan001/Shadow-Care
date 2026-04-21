const express = require('express');
const Schedule = require('../models/Schedule');
const authMiddleware = require('../middleware/auth');

const router = express.Router();

// All routes require authentication
router.use(authMiddleware);

/**
 * POST /api/schedules
 * Create a new care schedule for a parent.
 */
router.post('/', async (req, res) => {
  try {
    const { parentId, taskType, taskName, scheduledTime, responseDeadlineMinutes } = req.body;

    if (!parentId || !taskType || !taskName || !scheduledTime) {
      return res.status(400).json({ message: 'parentId, taskType, taskName, and scheduledTime are required.' });
    }

    // Set today's date as the schedule date
    const scheduleDate = new Date().toISOString().split('T')[0];

    const schedule = await Schedule.create({
      userId: req.user.id,
      parentId,
      taskType,
      taskName,
      scheduledTime,
      scheduleDate,
      responseDeadlineMinutes: responseDeadlineMinutes || 30,
    });

    res.status(201).json({
      message: 'Schedule created successfully!',
      schedule,
    });
  } catch (error) {
    console.error('Create schedule error:', error.message);
    res.status(500).json({ message: 'Server error while creating schedule.' });
  }
});

/**
 * GET /api/schedules
 * Get all schedules for today belonging to the authenticated user.
 * Supports optional ?date=YYYY-MM-DD query parameter.
 */
router.get('/', async (req, res) => {
  try {
    const date = req.query.date || new Date().toISOString().split('T')[0];

    const schedules = await Schedule.find({
      userId: req.user.id,
      scheduleDate: date,
    })
      .populate('parentId', 'name age')
      .sort({ scheduledTime: 1 });

    res.json(schedules);
  } catch (error) {
    console.error('Get schedules error:', error.message);
    res.status(500).json({ message: 'Server error while fetching schedules.' });
  }
});

/**
 * DELETE /api/schedules/:id
 * Delete a specific schedule.
 */
router.delete('/:id', async (req, res) => {
  try {
    const schedule = await Schedule.findOneAndDelete({
      _id: req.params.id,
      userId: req.user.id,
    });

    if (!schedule) {
      return res.status(404).json({ message: 'Schedule not found.' });
    }

    res.json({ message: 'Schedule deleted successfully.' });
  } catch (error) {
    console.error('Delete schedule error:', error.message);
    res.status(500).json({ message: 'Server error while deleting schedule.' });
  }
});

module.exports = router;
