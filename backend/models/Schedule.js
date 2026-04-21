const mongoose = require('mongoose');

/**
 * Schedule Schema
 * Stores daily care tasks (medicine, meals) for each parent.
 * Tracks task status and reminder state for the decision engine.
 */
const scheduleSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  parentId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Parent',
    required: true,
  },
  taskType: {
    type: String,
    enum: ['medicine', 'meal'],
    required: [true, 'Task type is required'],
  },
  taskName: {
    type: String,
    required: [true, 'Task name is required'],
    trim: true,
  },
  scheduledTime: {
    type: String, // HH:mm format, e.g. "08:30"
    required: [true, 'Scheduled time is required'],
  },
  status: {
    type: String,
    enum: ['pending', 'completed', 'missed'],
    default: 'pending',
  },
  reminderSentAt: {
    type: Date,
    default: null,
  },
  reminderCount: {
    type: Number,
    default: 0,
  },
  responseDeadlineMinutes: {
    type: Number,
    default: 30, // minutes to wait before escalating
  },
  scheduleDate: {
    type: String, // YYYY-MM-DD format for daily tracking
    required: true,
  },
}, {
  timestamps: true,
});

module.exports = mongoose.model('Schedule', scheduleSchema);
