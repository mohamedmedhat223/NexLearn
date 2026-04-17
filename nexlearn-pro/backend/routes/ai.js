const express = require('express');
const router = express.Router();
const axios = require('axios');

// AI Assistant endpoint
router.post('/chat', async (req, res) => {
  try {
    const { message, videoTitle, track, level } = req.body;
    
    if (!message) {
      return res.status(400).json({ success: false, error: 'Message is required' });
    }
    
    const apiKey = process.env.OPENAI_API_KEY;
    
    // Context-aware prompt
    const systemPrompt = `You are an AI learning assistant for NexLearn Pro, an educational platform.
    
Current context:
- Track: ${track || 'General'}
- Video/Topic: ${videoTitle || 'Not specified'}
- Level: ${level || 'All levels'}

Rules:
1. Only answer questions related to the current track/topic or general programming/tech learning
2. If the question is unrelated to learning, technology, or the current context, politely decline
3. Provide helpful, educational responses
4. Keep responses concise but informative
5. Encourage learning and practice`;

    if (apiKey) {
      // Use OpenAI API
      const response = await axios.post(
        'https://api.openai.com/v1/chat/completions',
        {
          model: 'gpt-3.5-turbo',
          messages: [
            { role: 'system', content: systemPrompt },
            { role: 'user', content: message }
          ],
          max_tokens: 500,
          temperature: 0.7
        },
        {
          headers: {
            'Authorization': `Bearer ${apiKey}`,
            'Content-Type': 'application/json'
          }
        }
      );
      
      const aiResponse = response.data.choices[0].message.content;
      
      res.json({ 
        success: true, 
        response: aiResponse,
        source: 'openai'
      });
    } else {
      // Mock fallback - intelligent responses based on keywords
      const lowerMessage = message.toLowerCase();
      let mockResponse = '';
      
      // Check if question is related to current context
      const relatedKeywords = [
        'learn', 'code', 'program', 'tutorial', 'course', 'video',
        'python', 'javascript', 'web', 'security', 'network', 'ai',
        'machine learning', 'beginner', 'advanced', 'how to', 'what is',
        'explain', 'help', 'understand', 'concept', 'function', 'variable'
      ];
      
      const isRelated = relatedKeywords.some(keyword => 
        lowerMessage.includes(keyword) || 
        (track && lowerMessage.includes(track.toLowerCase()))
      );
      
      if (!isRelated && !lowerMessage.includes('?')) {
        mockResponse = "I'm here to help you learn! Please ask a specific question about your current course or topic.";
      } else if (!isRelated) {
        mockResponse = "That question seems outside our current learning context. I can help you with topics related to " + 
          (track || "programming and technology") + ". Would you like to ask something about your current lesson?";
      } else {
        // Generate contextual mock response
        const responses = {
          explain: `Let me explain this concept clearly. In ${track || 'this topic'}, understanding the fundamentals is key. The main idea involves breaking down complex problems into smaller, manageable parts.`,
          summarize: `Here's a summary: The video covers essential concepts in ${track || 'this area'}. Key takeaways include understanding core principles, practical applications, and best practices for implementation.`,
          recommend: `Based on your progress in ${track || 'this track'}, I'd suggest exploring related topics that build on what you've learned. Practice the current concepts before moving to advanced material.`,
          default: `Great question! This relates to ${track || 'your current learning path'}. The key is to understand the underlying concepts and practice regularly. Would you like me to elaborate on any specific aspect?`
        };
        
        if (lowerMessage.includes('explain')) {
          mockResponse = responses.explain;
        } else if (lowerMessage.includes('summar')) {
          mockResponse = responses.summarize;
        } else if (lowerMessage.includes('recommend') || lowerMessage.includes('suggest')) {
          mockResponse = responses.recommend;
        } else {
          mockResponse = responses.default;
        }
      }
      
      res.json({ 
        success: true, 
        response: mockResponse,
        source: 'mock'
      });
    }
  } catch (error) {
    console.error('AI Error:', error.message);
    
    // Fallback response on error
    res.json({ 
      success: true, 
      response: "I'm having trouble connecting right now. Please try again later. Meanwhile, continue practicing what you've learned!",
      source: 'fallback'
    });
  }
});

// Get course recommendations
router.post('/recommend', async (req, res) => {
  try {
    const { currentTrack, completedCourses, level } = req.body;
    
    const DataStore = require('../controllers/dataController');
    const data = DataStore.readCourses();
    
    // Filter courses based on criteria
    let recommendations = data.courses.filter(course => {
      // Don't recommend completed courses
      if (completedCourses?.includes(course.id)) return false;
      
      // Prefer same track
      if (currentTrack && course.track === currentTrack) return true;
      
      return true;
    });
    
    // Sort by level appropriateness
    const levelOrder = ['Beginner', 'Intermediate', 'Advanced'];
    const currentLevelIndex = levelOrder.indexOf(level || 'Beginner');
    
    recommendations.sort((a, b) => {
      const aIndex = levelOrder.indexOf(a.level);
      const bIndex = levelOrder.indexOf(b.level);
      
      // Prefer courses at same or next level
      if (aIndex >= currentLevelIndex && bIndex < currentLevelIndex) return -1;
      if (bIndex >= currentLevelIndex && aIndex < currentLevelIndex) return 1;
      
      return aIndex - bIndex;
    });
    
    // Return top 5 recommendations
    res.json({ 
      success: true, 
      recommendations: recommendations.slice(0, 5)
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

module.exports = router;
