const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const { startReminderScheduler } = require('./services/reminderService');

// Load environment variables
dotenv.config();

// Import routes
const authRoutes = require('./routes/auth');
const parentRoutes = require('./routes/parents');
const scheduleRoutes = require('./routes/schedules');
const responseRoutes = require('./routes/responses');
const alertRoutes = require('./routes/alerts');
const dashboardRoutes = require('./routes/dashboard');

// Initialize Express app
const app = express();

// ─── Middleware ──────────────────────────────────────────────
app.use(cors());                    // Enable CORS for frontend
app.use(express.json());            // Parse JSON request bodies
app.use(morgan('dev'));             // HTTP request logging

// ─── Health Check ───────────────────────────────────────────
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    message: '🩺 Shadow Care API is running',
    timestamp: new Date().toISOString(),
  });
});

// ─── API Routes ─────────────────────────────────────────────
app.use('/api/auth', authRoutes);
app.use('/api/parents', parentRoutes);
app.use('/api/schedules', scheduleRoutes);
app.use('/api/responses', responseRoutes);
app.use('/api/alerts', alertRoutes);
app.use('/api/dashboard', dashboardRoutes);

// ─── 404 Handler ────────────────────────────────────────────
app.use((req, res) => {
  res.status(404).json({ message: 'Route not found.' });
});

// ─── Error Handler ──────────────────────────────────────────
app.use((err, req, res, next) => {
  console.error('Server error:', err.stack);
  res.status(500).json({ message: 'Internal server error.' });
});

// ─── Start Server ───────────────────────────────────────────
const PORT = process.env.PORT || 5000;

const startServer = async () => {
  // Connect to MongoDB
  await connectDB();

  // Start the reminder scheduler (cron)
  startReminderScheduler();

  // Listen
  app.listen(PORT, () => {
    console.log(`\n🚀 Shadow Care API running on http://localhost:${PORT}`);
    console.log(`📋 API Health: http://localhost:${PORT}/api/health\n`);
  });
};

startServer();
