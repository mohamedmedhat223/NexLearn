require('dotenv').config();
const express = require('express');
const cors = require('cors');
const path = require('path');

// Import routes
const coursesRouter = require('./routes/courses');
const usersRouter = require('./routes/users');
const youtubeRouter = require('./routes/youtube');
const adminRouter = require('./routes/admin');
const aiRouter = require('./routes/ai');
const progressRouter = require('./routes/progress');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Static files - serve frontend
app.use(express.static(path.join(__dirname, '../frontend')));

// API Routes
app.use('/api/courses', coursesRouter);
app.use('/api/users', usersRouter);
app.use('/api/youtube', youtubeRouter);
app.use('/api/admin/users', adminRouter);
app.use('/api/ai', aiRouter);
app.use('/api/progress', progressRouter);

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'NexLearn Pro API is running' });
});

// Serve frontend for all other routes (SPA)
app.get('/{*path}', (req, res) => {
  res.sendFile(path.join(__dirname, '../frontend/index.html'));
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ 
    success: false, 
    error: 'Something went wrong!',
    message: process.env.NODE_ENV === 'development' ? err.message : undefined
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`
╔═══════════════════════════════════════════════════════════╗
║                                                           ║
║   🎓 NexLearn Pro Server Running                          ║
║                                                           ║
║   🌐 http://localhost:${PORT}                               ║
║   📚 API: http://localhost:${PORT}/api                      ║
║                                                           ║
║   Environment: ${process.env.NODE_ENV || 'development'}                           ║
║                                                           ║
╚═══════════════════════════════════════════════════════════╝
  `);
});

module.exports = app;
