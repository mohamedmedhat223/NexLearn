const express = require('express');
const router = express.Router();
const axios = require('axios');

// Get playlist videos from YouTube
router.get('/playlist', async (req, res) => {
  try {
    const { playlistId } = req.query;
    
    if (!playlistId) {
      return res.status(400).json({ success: false, error: 'playlistId is required' });
    }
    
    // Use YouTube Data API v3 - with fallback to mock data
    const apiKey = process.env.YOUTUBE_API_KEY;
    
    if (apiKey) {
      // Fetch from YouTube API
      const response = await axios.get('https://www.googleapis.com/youtube/v3/playlistItems', {
        params: {
          part: 'snippet,contentDetails',
          playlistId: playlistId,
          maxResults: 50,
          key: apiKey
        }
      });
      
      const videos = response.data.items.map(item => ({
        videoId: item.contentDetails.videoId,
        title: item.snippet.title,
        description: item.snippet.description,
        thumbnail: item.snippet.thumbnails?.medium?.url || item.snippet.thumbnails?.default?.url,
        position: item.snippet.position
      }));
      
      res.json({ success: true, videos, playlistId });
    } else {
      // Fallback: Return embedded playlist info without API
      // This allows the system to work without an API key
      res.json({ 
        success: true, 
        playlistId,
        useEmbed: true,
        embedUrl: `https://www.youtube.com/embed/videoseries?list=${playlistId}`,
        message: 'YouTube API key not configured. Using embed mode.'
      });
    }
  } catch (error) {
    console.error('YouTube API Error:', error.message);
    
    // Fallback response on error
    res.json({ 
      success: true, 
      playlistId: req.query.playlistId,
      useEmbed: true,
      embedUrl: `https://www.youtube.com/embed/videoseries?list=${req.query.playlistId}`,
      message: 'Using embed mode due to API error.'
    });
  }
});

// Search YouTube (limited use)
router.get('/search', async (req, res) => {
  try {
    const { q, type = 'video', maxResults = 10 } = req.query;
    
    if (!q) {
      return res.status(400).json({ success: false, error: 'Search query is required' });
    }
    
    const apiKey = process.env.YOUTUBE_API_KEY;
    
    if (!apiKey) {
      return res.status(400).json({ 
        success: false, 
        error: 'YouTube API key not configured for search' 
      });
    }
    
    const response = await axios.get('https://www.googleapis.com/youtube/v3/search', {
      params: {
        part: 'snippet',
        q: q,
        type: type,
        maxResults: maxResults,
        key: apiKey
      }
    });
    
    const results = response.data.items.map(item => ({
      videoId: item.id.videoId,
      title: item.snippet.title,
      description: item.snippet.description,
      thumbnail: item.snippet.thumbnails?.medium?.url,
      channelTitle: item.snippet.channelTitle
    }));
    
    res.json({ success: true, results });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

module.exports = router;
