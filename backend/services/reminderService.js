const cron = require('node-cron');
const Schedule = require('../models/Schedule');
const { checkOverdueSchedules } = require('./decisionEngine');

/**
 * Reminder Service
 * Uses node-cron to check for due care tasks every minute.
 *
 * - Finds schedules matching the current time
 * - Marks them as "reminded" (sets reminderSentAt)
 * - Also checks for overdue schedules and escalates via decision engine
 */

/**
 * Get the current time in HH:mm format
 */
const getCurrentTime = () => {
  const now = new Date();
  const hours = String(now.getHours()).padStart(2, '0');
  const minutes = String(now.getMinutes()).padStart(2, '0');
  return `${hours}:${minutes}`;
};

/**
 * Get today's date in YYYY-MM-DD format
 */
const getToday = () => {
  return new Date().toISOString().split('T')[0];
};

/**
 * Start the cron-based reminder scheduler.
 * Runs every minute to check for due and overdue tasks.
 */
const startReminderScheduler = () => {
  console.log('⏰ Reminder scheduler started (runs every minute)');

  // Run every minute: "* * * * *"
  cron.schedule('* * * * *', async () => {
    const currentTime = getCurrentTime();
    const today = getToday();

    try {
      // Find schedules due right now that haven't been reminded yet
      const dueSchedules = await Schedule.find({
        scheduleDate: today,
        scheduledTime: currentTime,
        status: 'pending',
        reminderSentAt: null,
      });

      for (const schedule of dueSchedules) {
        // Mark reminder as sent
        schedule.reminderSentAt = new Date();
        schedule.reminderCount = 1;
        await schedule.save();
        console.log(`📢 Reminder triggered for: ${schedule.taskName} at ${currentTime}`);
      }

      // Check for overdue schedules (escalation logic)
      await checkOverdueSchedules();

    } catch (error) {
      console.error('❌ Reminder scheduler error:', error.message);
    }
  });
};

module.exports = { startReminderScheduler };
