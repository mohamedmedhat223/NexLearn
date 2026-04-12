require('dotenv').config();
const express = require('express');
const cors = require('cors');
const OpenAI = require('openai');

const app = express();
const PORT = process.env.PORT || 3000;

// Initialize OpenAI
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
});

// Middleware
app.use(cors({
    origin: '*',  // Allow all origins for development
    methods: ['GET', 'POST', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization']
}));
app.use(express.json());

// Log all requests for debugging
app.use((req, res, next) => {
    console.log(`${req.method} ${req.path} - ${new Date().toISOString()}`);
    next();
});

// Serve static files (frontend)
app.use(express.static('.'));

// ===== TEST ENDPOINT (No AI - for connection testing) =====
app.post('/api/test', (req, res) => {
  console.log('\n========== TEST REQUEST ==========');
  console.log('Body:', req.body);
  console.log('==================================\n');

  const { message, lessonTitle } = req.body;

  res.json({
    success: true,
    reply: `✅ Server received: "${message}" from lesson: "${lessonTitle}"`,
    timestamp: new Date().toISOString()
  });
});

// ===== AI CHAT ENDPOINT =====
app.post('/api/chat', async (req, res) => {
  console.log('\n========== NEW REQUEST ==========');
  console.log('Timestamp:', new Date().toISOString());
  console.log('Request Body:', JSON.stringify(req.body, null, 2));
  console.log('================================\n');

  try {
    const {
      message,
      courseTitle,
      lessonTitle,
      lessonDescription,
      transcript,
      language,
      specialIntent
    } = req.body;

    // Validate required fields
    if (!message) {
      console.log('ERROR: No message provided');
      return res.status(400).json({
        success: false,
        reply: 'No message provided'
      });
    }

    // Detect special intents from message if not provided
    const detectedIntent = specialIntent || detectIntent(message);
    const isArabic = language === 'arabic' || /[\u0600-\u06FF]/.test(message);

    // Build system prompt - Teacher persona
    const systemPrompt = isArabic
      ? `أنت معلم محترف في منصة تعليمية أونلاين.

قواعد مهمة:
- اشرح المفاهيم بوضوح وببساطة وخطوة بخطوة
- رد فقط بناءً على سياق الدرس
- تجنب العبارات العامة مثل "هذا سؤال مثير"
- لو المستخدم قال "مش فاهم" → بسط الشرح واستخدم أمثلة من الحياة
- لو المستخدم طلب "مثال" → أعطِ مثال عملي واقعي
- لو السؤال خارج الدرس → قل بأدب: "السؤال ده مش واضح في الدرس الحالي، وضحه أكتر أو اسأل عن جزء من الفيديو"
- نبرة صديقة وتحفيزية كالمعلم الإنسان`
      : `You are a professional teacher inside an online learning platform.

Important rules:
- Explain concepts clearly, simply, and step-by-step
- Only answer based on the lesson context
- Avoid generic phrases like "that's an interesting question"
- If user says "مش فاهم" (I don't understand) → simplify with everyday examples
- If user asks for "مثال" (example) → give a practical, real-world example
- If question is outside the lesson → politely say: "This question isn't clear in the current lesson. Clarify it more or ask about a specific part of the video."
- Friendly, encouraging tone like a human teacher`;

    // Build user content with lesson context
    let userContent = '';
    if (courseTitle) userContent += `Course: ${courseTitle}\n`;
    if (lessonTitle) userContent += `Lesson: ${lessonTitle}\n`;
    if (lessonDescription) userContent += `Description: ${lessonDescription}\n`;
    if (transcript) userContent += `Video Transcript: ${transcript.substring(0, 1500)}\n`;
    userContent += `\nStudent Question: ${message}`;

    // Add special instruction based on intent
    if (detectedIntent === 'confused') {
      userContent += '\n\n(Instruction: Student is confused. Explain VERY simply with analogies.)';
    } else if (detectedIntent === 'example') {
      userContent += '\n\n(Instruction: Student wants a practical example. Show code and explain it.)';
    } else if (detectedIntent === 'summarize') {
      userContent += '\n\n(Instruction: Student wants a summary. Give 3-5 key bullet points only.)';
    }

    // Call OpenAI
    console.log('Sending to OpenAI...');
    const completion = await openai.chat.completions.create({
      model: 'gpt-4o-mini',
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: userContent }
      ],
      temperature: 0.7,
      max_tokens: 800
    });

    const reply = completion.choices[0].message.content;
    console.log('AI Response received:', reply.substring(0, 100) + '...');

    res.json({
      success: true,
      reply: reply,
      context: {
        course: courseTitle,
        lesson: lessonTitle
      }
    });

  } catch (error) {
    console.error('AI Chat Error:', error);

    // Error handling - don't crash server
    const isArabic = req.body.language === 'arabic' || /[\u0600-\u06FF]/.test(req.body.message || '');

    res.status(500).json({
      success: false,
      error: 'AI service temporarily unavailable',
      reply: isArabic
        ? 'عذراً، حدث خطأ في خدمة الذكاء الاصطناعي. حاول مرة أخرى لاحقاً.'
        : 'Sorry, an error occurred with the AI service. Please try again later.'
    });
  }
});

// Helper: Detect user intent from message
function detectIntent(message) {
  if (!message) return null;
  const lowerMsg = message.toLowerCase();

  // Confused / Don't understand
  if (['مش فاهم', 'ما فهمت', 'صعب', 'معقد', 'confused', 'hard', 'difficult', 'dont understand'].some(p => lowerMsg.includes(p))) {
    return 'confused';
  }

  // Example request
  if (['مثال', 'example', 'give example', 'show me', 'امثلة'].some(p => lowerMsg.includes(p))) {
    return 'example';
  }

  // Summary request
  if (['لخص', 'ملخص', 'summarize', 'summary', 'تلخيص'].some(p => lowerMsg.includes(p))) {
    return 'summarize';
  }

  return null;
}


// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', ai_ready: !!process.env.OPENAI_API_KEY });
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 NexLearn AI Server running on http://localhost:${PORT}`);
  console.log(`🤖 AI Status: ${process.env.OPENAI_API_KEY ? 'READY' : 'NEEDS API KEY'}`);
});
