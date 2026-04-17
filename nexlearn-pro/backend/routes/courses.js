const express = require('express');
const router = express.Router();
const DataStore = require('../controllers/dataController');

// Get all courses
router.get('/', (req, res) => {
  try {
    const data = DataStore.readCourses();
    
    // Filter by track if provided
    const { track, level, language } = req.query;
    let courses = data.courses;
    
    if (track) {
      courses = courses.filter(c => c.track === track);
    }
    if (level) {
      courses = courses.filter(c => c.level === level);
    }
    if (language) {
      courses = courses.filter(c => c.language === language);
    }
    
    res.json({ success: true, courses });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Get single course by ID
router.get('/:id', (req, res) => {
  try {
    const data = DataStore.readCourses();
    const course = data.courses.find(c => c.id === req.params.id);
    
    if (!course) {
      return res.status(404).json({ success: false, error: 'Course not found' });
    }
    
    res.json({ success: true, course });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Create new course (Admin only)
router.post('/', (req, res) => {
  try {
    const { title, playlistId, track, level, language, thumbnail, description } = req.body;
    
    if (!title || !playlistId || !track) {
      return res.status(400).json({ success: false, error: 'Title, playlistId, and track are required' });
    }
    
    const data = DataStore.readCourses();
    const newCourse = {
      id: DataStore.generateId('courses'),
      title,
      playlistId,
      track,
      level: level || 'Beginner',
      language: language || 'English',
      thumbnail: thumbnail || `https://i.ytimg.com/vi/${playlistId}/hqdefault.jpg`,
      description: description || '',
      createdAt: new Date().toISOString()
    };
    
    data.courses.push(newCourse);
    DataStore.writeCourses(data);
    
    res.status(201).json({ success: true, course: newCourse });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Update course (Admin only)
router.put('/:id', (req, res) => {
  try {
    const data = DataStore.readCourses();
    const index = data.courses.findIndex(c => c.id === req.params.id);
    
    if (index === -1) {
      return res.status(404).json({ success: false, error: 'Course not found' });
    }
    
    const { title, playlistId, track, level, language, thumbnail, description } = req.body;
    
    if (title) data.courses[index].title = title;
    if (playlistId) data.courses[index].playlistId = playlistId;
    if (track) data.courses[index].track = track;
    if (level) data.courses[index].level = level;
    if (language) data.courses[index].language = language;
    if (thumbnail) data.courses[index].thumbnail = thumbnail;
    if (description) data.courses[index].description = description;
    
    DataStore.writeCourses(data);
    
    res.json({ success: true, course: data.courses[index] });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Delete course (Admin only)
router.delete('/:id', (req, res) => {
  try {
    const data = DataStore.readCourses();
    const index = data.courses.findIndex(c => c.id === req.params.id);
    
    if (index === -1) {
      return res.status(404).json({ success: false, error: 'Course not found' });
    }
    
    data.courses.splice(index, 1);
    DataStore.writeCourses(data);
    
    res.json({ success: true, message: 'Course deleted successfully' });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

module.exports = router;
