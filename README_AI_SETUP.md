# NexLearn AI Chatbot Setup Guide

## 🚀 Quick Start

### 1. Install Dependencies

```bash
npm install
```

### 2. Set Up OpenAI API Key

1. Copy the example environment file:
```bash
cp .env.example .env
```

2. Edit `.env` and add your OpenAI API key:
```
OPENAI_API_KEY=sk-your_actual_api_key_here
```

Get your API key from: https://platform.openai.com/api-keys

### 3. Start the Server

```bash
npm start
```

The server will run on `http://localhost:3000`

### 4. Open the Application

Open `index.html` in your browser or visit `http://localhost:3000`

## 📡 API Endpoint

The AI chatbot uses this endpoint:

```
POST http://localhost:3000/api/chat
```

**Request Body:**
```json
{
  "courseTitle": "JavaScript Fundamentals",
  "lessonTitle": "Introduction to JavaScript",
  "lessonDescription": "What is JavaScript, why learn it...",
  "videoTopic": "JavaScript Introduction",
  "transcript": null,
  "userMessage": "مش فاهم",
  "language": "arabic",
  "specialIntent": "confused"
}
```

## 🎯 How It Works

1. User opens a video lesson
2. Clicks the 🤖 chat button
3. Types a question in Arabic or English
4. Frontend sends message + lesson context to `/api/chat`
5. Backend creates a smart prompt with lesson context
6. OpenAI generates a contextual response
7. Response is shown in the chat

## ✨ Special Features

### Smart Intent Detection
- **"مش فاهم"** → Simplified explanation with analogies
- **"مثال"** → Practical code examples
- **"لخص"** → Bullet-point summary
- **"اشرح بالتفصيل"** → Deep technical explanation

### Context Awareness
Every message includes:
- Course title
- Lesson title
- Lesson description
- Topic
- Video transcript (if available)
- User's language preference

## 🛠️ Troubleshooting

### "AI service unavailable" error
- Make sure the server is running: `npm start`
- Check that your OpenAI API key is correct in `.env`
- Verify you have internet connection

### CORS errors
- Make sure you're accessing via `http://localhost:3000`
- Don't open `index.html` directly from file system

## 📁 File Structure

```
📦 NexLearn/
├── index.html              # Frontend UI
├── style.css               # Styling
├── script.js               # Frontend logic + AI integration
├── server.js               # Backend API
├── package.json            # Dependencies
├── .env                    # API keys (not in git)
├── .env.example            # Example environment
└── README_AI_SETUP.md      # This file
```

## 🔒 Security Notes

- Never commit `.env` to git (it contains your API key)
- The backend validates all inputs before sending to OpenAI
- API key is only stored server-side

## 💡 Tips

1. **Better responses**: The more specific your question, the better the AI answers
2. **Arabic support**: AI responds in Arabic when the UI language is Arabic
3. **Lesson context**: AI only knows about the current lesson, not the entire course
4. **Transcripts**: Add transcript data to lessons for even smarter responses

## 🎓 Example Interactions

### Example 1: User is confused
**User:** "مش فاهم"
**AI:** Explains simply with everyday analogies

### Example 2: User wants example
**User:** "مثال على المتغيرات"
**AI:** Shows practical code example for the current lesson

### Example 3: User wants summary
**User:** "لخص لي الدرس"
**AI:** Returns 3-5 key bullet points

---

**Ready to go!** Start the server and test the AI chatbot! 🤖✨
