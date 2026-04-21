const Schedule = require('../models/Schedule');
const Response = require('../models/Response');
const { createWarningAlert, createCriticalAlert } = require('./alertService');

/**
 * Decision Engine
 * Implements rule-based logic to process responses and handle escalation.
 *
 * Rules:
 *  1. Response = "taken"     → Mark schedule as completed
 *  2. Response = "not_taken" → Create a warning alert
 *  3. No response within deadline → Resend reminder (increment count)
 *  4. Still no response (2× deadline) → Create critical alert, mark as missed
 */

/**
 * Process a user's response to a care reminder.
 * @param {String} scheduleId - The schedule being responded to
 * @param {String} userId - The user submitting the response
 * @param {String} responseType - "taken" or "not_taken"
 */
const processResponse = async (scheduleId, userId, responseType) => {
  const schedule = await Schedule.findById(scheduleId);
  if (!schedule) {
    throw new Error('Schedule not found');
  }

  // Save the response in the database
  const response = await Response.create({
    scheduleId,
    userId,
    response: responseType,
    respondedAt: new Date(),
  });

  if (responseType === 'taken') {
    // Rule 1: Mark as completed
    schedule.status = 'completed';
    await schedule.save();
    console.log(`✅ Schedule ${scheduleId} marked as completed.`);
  } else if (responseType === 'not_taken') {
    // Rule 2: Create warning alert
    await createWarningAlert(schedule);
    console.log(`⚠️  Warning alert raised for schedule ${scheduleId}.`);
  }

  return { schedule, response };
};

/**
 * Check for overdue schedules and escalate as needed.
 * Called periodically by the reminder service cron job.
 *
 * Rule 3 & 4: No response handling
 */
const checkOverdueSchedules = async () => {
  const today = new Date().toISOString().split('T')[0]; // YYYY-MM-DD
  const now = new Date();

  // Find all pending schedules for today that have been reminded
  const pendingSchedules = await Schedule.find({
    scheduleDate: today,
    status: 'pending',
    reminderSentAt: { $ne: null },
  });

  for (const schedule of pendingSchedules) {
    const reminderTime = new Date(schedule.reminderSentAt);
    const minutesSinceReminder = (now - reminderTime) / (1000 * 60);
    const deadline = schedule.responseDeadlineMinutes;

    if (minutesSinceReminder >= deadline * 2 && schedule.reminderCount >= 2) {
      // Rule 4: Extended deadline passed, no response → critical alert + missed
      schedule.status = 'missed';
      await schedule.save();
      await createCriticalAlert(schedule);
      console.log(`🚨 Schedule ${schedule._id} escalated to CRITICAL.`);
    } else if (minutesSinceReminder >= deadline && schedule.reminderCount < 2) {
      // Rule 3: First deadline passed → resend reminder
      schedule.reminderCount += 1;
      schedule.reminderSentAt = now;
      await schedule.save();
      await createWarningAlert(
        schedule,
        `⏰ Reminder resent for ${schedule.taskName}. No response received.`
      );
      console.log(`🔄 Reminder resent for schedule ${schedule._id} (attempt ${schedule.reminderCount}).`);
    }
  }
};

module.exports = {
  processResponse,
  checkOverdueSchedules,
};
