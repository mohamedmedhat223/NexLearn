const express = require('express');
const router = express.Router();
const DataStore = require('../controllers/dataController');

// Middleware to check admin role
const verifyAdmin = (req, res, next) => {
  const authHeader = req.headers.authorization;
  
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ success: false, error: 'No token provided' });
  }
  
  const jwt = require('jsonwebtoken');
  const JWT_SECRET = process.env.JWT_SECRET || 'nexlearn-pro-secret-key-2025';
  
  try {
    const token = authHeader.split(' ')[1];
    const decoded = jwt.verify(token, JWT_SECRET);
    
    if (decoded.role !== 'admin') {
      return res.status(403).json({ success: false, error: 'Admin access required' });
    }
    
    req.user = decoded;
    next();
  } catch (error) {
    res.status(401).json({ success: false, error: 'Invalid token' });
  }
};

// Get all users (Admin only)
router.get('/', verifyAdmin, (req, res) => {
  try {
    const data = DataStore.readUsers();
    
    // Remove passwords from response
    const users = data.users.map(user => ({
      id: user.id,
      email: user.email,
      name: user.name,
      role: user.role,
      subscription: user.subscription,
      xp: user.xp,
      level: user.level,
      streak: user.streak,
      lastLogin: user.lastLogin,
      createdAt: user.createdAt
    }));
    
    res.json({ success: true, users });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Update user subscription (Admin only)
router.put('/:id/subscription', verifyAdmin, (req, res) => {
  try {
    const { subscription } = req.body;
    
    if (!['free', 'premium'].includes(subscription)) {
      return res.status(400).json({ 
        success: false, 
        error: 'Subscription must be "free" or "premium"' 
      });
    }
    
    const data = DataStore.readUsers();
    const userIndex = data.users.findIndex(u => u.id === req.params.id);
    
    if (userIndex === -1) {
      return res.status(404).json({ success: false, error: 'User not found' });
    }
    
    data.users[userIndex].subscription = subscription;
    DataStore.writeUsers(data);
    
    res.json({ 
      success: true, 
      message: `User subscription updated to ${subscription}`,
      user: {
        id: data.users[userIndex].id,
        email: data.users[userIndex].email,
        subscription: data.users[userIndex].subscription
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Delete user (Admin only)
router.delete('/:id', verifyAdmin, (req, res) => {
  try {
    const data = DataStore.readUsers();
    const userIndex = data.users.findIndex(u => u.id === req.params.id);
    
    if (userIndex === -1) {
      return res.status(404).json({ success: false, error: 'User not found' });
    }
    
    // Prevent deleting yourself
    if (req.user.id === req.params.id) {
      return res.status(400).json({ success: false, error: 'Cannot delete your own account' });
    }
    
    data.users.splice(userIndex, 1);
    DataStore.writeUsers(data);
    
    res.json({ success: true, message: 'User deleted successfully' });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

module.exports = router;
