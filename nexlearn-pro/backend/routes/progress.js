const express = require('express');
const router = express.Router();
const DataStore = require('../controllers/dataController');

// Update user progress
router.post('/progress', async (req, res) => {
  try {
    const authHeader = req.headers.authorization;
    
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({ success: false, error: 'No token provided' });
    }
    
    const jwt = require('jsonwebtoken');
    const JWT_SECRET = process.env.JWT_SECRET || 'nexlearn-pro-secret-key-2025';
    
    const token = authHeader.split(' ')[1];
    const decoded = jwt.verify(token, JWT_SECRET);
    
    const { courseId, videoId, completed } = req.body;
    
    const data = DataStore.readUsers();
    const userIndex = data.users.findIndex(u => u.id === decoded.id);
    
    if (userIndex === -1) {
      return res.status(404).json({ success: false, error: 'User not found' });
    }
    
    // Initialize progress if not exists
    if (!data.users[userIndex].progress) {
      data.users[userIndex].progress = {};
    }
    
    if (!data.users[userIndex].progress[courseId]) {
      data.users[userIndex].progress[courseId] = {
        videos: [],
        completed: false,
        lastWatched: null
      };
    }
    
    // Update video progress
    if (videoId) {
      const courseProgress = data.users[userIndex].progress[courseId];
      
      if (completed) {
        if (!courseProgress.videos.includes(videoId)) {
          courseProgress.videos.push(videoId);
          // Award XP for completing a video
          data.users[userIndex].xp += 10;
        }
      }
      
      courseProgress.lastWatched = new Date().toISOString();
    }
    
    // Check and update level based on XP
    const newLevel = Math.floor(data.users[userIndex].xp / 100) + 1;
    if (newLevel > data.users[userIndex].level) {
      data.users[userIndex].level = newLevel;
    }
    
    DataStore.writeUsers(data);
    
    res.json({ 
      success: true, 
      xp: data.users[userIndex].xp,
      level: data.users[userIndex].level
    });
  } catch (error) {
    res.status(401).json({ success: false, error: 'Invalid token' });
  }
});

// Get user progress - specific course
router.get('/progress/course/:courseId', async (req, res) => {
  try {
    const authHeader = req.headers.authorization;
    
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({ success: false, error: 'No token provided' });
    }
    
    const jwt = require('jsonwebtoken');
    const JWT_SECRET = process.env.JWT_SECRET || 'nexlearn-pro-secret-key-2025';
    
    const token = authHeader.split(' ')[1];
    const decoded = jwt.verify(token, JWT_SECRET);
    
    const data = DataStore.readUsers();
    const user = data.users.find(u => u.id === decoded.id);
    
    if (!user) {
      return res.status(404).json({ success: false, error: 'User not found' });
    }
    
    const courseProgress = user.progress?.[req.params.courseId] || null;
    res.json({ success: true, progress: courseProgress });
  } catch (error) {
    res.status(401).json({ success: false, error: 'Invalid token' });
  }
});

// Get all user progress
router.get('/progress/all', async (req, res) => {
  try {
    const authHeader = req.headers.authorization;
    
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({ success: false, error: 'No token provided' });
    }
    
    const jwt = require('jsonwebtoken');
    const JWT_SECRET = process.env.JWT_SECRET || 'nexlearn-pro-secret-key-2025';
    
    const token = authHeader.split(' ')[1];
    const decoded = jwt.verify(token, JWT_SECRET);
    
    const data = DataStore.readUsers();
    const user = data.users.find(u => u.id === decoded.id);
    
    if (!user) {
      return res.status(404).json({ success: false, error: 'User not found' });
    }
    
    res.json({ success: true, progress: user.progress || {} });
  } catch (error) {
    res.status(401).json({ success: false, error: 'Invalid token' });
  }
});

// Update streak (call daily)
router.post('/streak', async (req, res) => {
  try {
    const authHeader = req.headers.authorization;
    
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({ success: false, error: 'No token provided' });
    }
    
    const jwt = require('jsonwebtoken');
    const JWT_SECRET = process.env.JWT_SECRET || 'nexlearn-pro-secret-key-2025';
    
    const token = authHeader.split(' ')[1];
    const decoded = jwt.verify(token, JWT_SECRET);
    
    const data = DataStore.readUsers();
    const userIndex = data.users.findIndex(u => u.id === decoded.id);
    
    if (userIndex === -1) {
      return res.status(404).json({ success: false, error: 'User not found' });
    }
    
    const today = new Date().toDateString();
    const lastLogin = user.lastLogin ? new Date(user.lastLogin).toDateString() : null;
    
    if (lastLogin !== today) {
      const yesterday = new Date();
      yesterday.setDate(yesterday.getDate() - 1);
      
      if (lastLogin === yesterday.toDateString()) {
        // Consecutive day
        data.users[userIndex].streak += 1;
        data.users[userIndex].xp += 5; // Bonus XP for streak
      } else if (lastLogin !== today) {
        // Reset streak if more than one day gap
        data.users[userIndex].streak = 1;
      }
      
      data.users[userIndex].lastLogin = new Date().toISOString();
      DataStore.writeUsers(data);
    }
    
    res.json({ 
      success: true, 
      streak: data.users[userIndex].streak,
      xp: data.users[userIndex].xp
    });
  } catch (error) {
    res.status(401).json({ success: false, error: 'Invalid token' });
  }
});

module.exports = router;
