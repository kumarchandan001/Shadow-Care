const mongoose = require('mongoose');

/**
 * Response Schema
 * Stores user responses to care reminders.
 * Links a response (taken / not_taken) back to a specific schedule.
 */
const responseSchema = new mongoose.Schema({
  scheduleId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Schedule',
    required: true,
  },
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  response: {
    type: String,
    enum: ['taken', 'not_taken'],
    required: [true, 'Response is required'],
  },
  respondedAt: {
    type: Date,
    default: Date.now,
  },
}, {
  timestamps: true,
});

module.exports = mongoose.model('Response', responseSchema);
