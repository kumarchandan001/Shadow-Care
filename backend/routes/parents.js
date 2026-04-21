const express = require('express');
const Parent = require('../models/Parent');
const authMiddleware = require('../middleware/auth');

const router = express.Router();

// All routes require authentication
router.use(authMiddleware);

/**
 * POST /api/parents
 * Add a new parent to the user's care list.
 */
router.post('/', async (req, res) => {
  try {
    const { name, age } = req.body;

    if (!name || !age) {
      return res.status(400).json({ message: 'Parent name and age are required.' });
    }

    const parent = await Parent.create({
      userId: req.user.id,
      name,
      age,
    });

    res.status(201).json({
      message: 'Parent added successfully!',
      parent,
    });
  } catch (error) {
    console.error('Add parent error:', error.message);
    res.status(500).json({ message: 'Server error while adding parent.' });
  }
});

/**
 * GET /api/parents
 * Get all parents belonging to the authenticated user.
 */
router.get('/', async (req, res) => {
  try {
    const parents = await Parent.find({ userId: req.user.id }).sort({ createdAt: -1 });
    res.json(parents);
  } catch (error) {
    console.error('Get parents error:', error.message);
    res.status(500).json({ message: 'Server error while fetching parents.' });
  }
});

/**
 * DELETE /api/parents/:id
 * Remove a parent from the user's care list.
 */
router.delete('/:id', async (req, res) => {
  try {
    const parent = await Parent.findOneAndDelete({
      _id: req.params.id,
      userId: req.user.id,
    });

    if (!parent) {
      return res.status(404).json({ message: 'Parent not found.' });
    }

    res.json({ message: 'Parent removed successfully.' });
  } catch (error) {
    console.error('Delete parent error:', error.message);
    res.status(500).json({ message: 'Server error while deleting parent.' });
  }
});

module.exports = router;
