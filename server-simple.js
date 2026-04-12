// SIMPLE SERVER FOR TESTING - NO AI
const express = require('express');
const cors = require('cors');

const app = express();

// Allow all CORS
app.use(cors({
    origin: '*',
    methods: ['GET', 'POST', 'OPTIONS'],
    allowedHeaders: ['Content-Type']
}));

app.use(express.json());

// Log every request
app.use((req, res, next) => {
    console.log(`🔥 ${req.method} ${req.path} - ${new Date().toLocaleTimeString()}`);
    next();
});

// Simple test endpoint
app.post('/api/test', (req, res) => {
    console.log('✅ TEST endpoint hit!');
    console.log('Body:', req.body);

    res.json({
        success: true,
        reply: `💀 Server received: "${req.body?.message || 'no message'}"`,
        timestamp: new Date().toISOString()
    });
});

// Simple chat endpoint - NO AI
app.post('/api/chat', (req, res) => {
    console.log('✅ CHAT endpoint hit!');
    console.log('Body:', JSON.stringify(req.body, null, 2));

    const { message, lessonTitle } = req.body;

    res.json({
        success: true,
        reply: `💀 Server is working! Received: "${message}" from lesson: "${lessonTitle}"`,
        context: { lesson: lessonTitle }
    });
});

// Health check
app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', message: 'Server is alive 💀' });
});

// Start
const PORT = 3000;
app.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
    console.log('📡 Endpoints:');
    console.log('   POST /api/test');
    console.log('   POST /api/chat');
    console.log('   GET  /api/health');
});
