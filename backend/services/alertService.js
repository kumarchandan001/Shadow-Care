const Alert = require('../models/Alert');

/**
 * Alert Service
 * Handles creation of warning and critical alerts in the database.
 */

/**
 * Create a warning alert (first-level escalation).
 * Called when a user responds "Not Taken" to a reminder.
 */
const createWarningAlert = async (schedule, message) => {
  try {
    const alert = await Alert.create({
      userId: schedule.userId,
      scheduleId: schedule._id,
      parentId: schedule.parentId,
      type: 'warning',
      message: message || `⚠️ ${schedule.taskName} was not taken on time.`,
    });
    console.log(`⚠️  Warning alert created for schedule ${schedule._id}`);
    return alert;
  } catch (error) {
    console.error('Error creating warning alert:', error.message);
  }
};

/**
 * Create a critical alert (second-level escalation).
 * Called when no response is received after extended deadline.
 */
const createCriticalAlert = async (schedule, message) => {
  try {
    const alert = await Alert.create({
      userId: schedule.userId,
      scheduleId: schedule._id,
      parentId: schedule.parentId,
      type: 'critical',
      message: message || `🚨 CRITICAL: No response for ${schedule.taskName}. Immediate attention needed!`,
    });
    console.log(`🚨 Critical alert created for schedule ${schedule._id}`);
    return alert;
  } catch (error) {
    console.error('Error creating critical alert:', error.message);
  }
};

module.exports = {
  createWarningAlert,
  createCriticalAlert,
};
