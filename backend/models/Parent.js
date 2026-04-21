const mongoose = require('mongoose');

/**
 * Parent Schema
 * Stores details of aging parents being cared for.
 * Each parent belongs to a specific user (caregiver).
 */
const parentSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  name: {
    type: String,
    required: [true, 'Parent name is required'],
    trim: true,
  },
  age: {
    type: Number,
    required: [true, 'Parent age is required'],
    min: 1,
  },
}, {
  timestamps: true,
});

module.exports = mongoose.model('Parent', parentSchema);
