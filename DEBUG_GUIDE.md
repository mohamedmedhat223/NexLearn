# NexLearn AI Connection Debugging Guide

## 🔴 Problem: "AI service is unavailable"

### Step 1: Check Server is Running

```bash
# In terminal, navigate to project folder
cd "d:/New folder (5)"

# Start server
npm start

# You should see:
# 🚀 NexLearn AI Server running on http://localhost:3000
# 🤖 AI Status: READY
```

### Step 2: Check API Key

```bash
# Check .env file exists
cat .env

# Should show:
# OPENAI_API_KEY=sk-your-key-here

# If missing, create it:
echo "OPENAI_API_KEY=sk-your-key-here" > .env
```

### Step 3: Test Backend (Browser Console)

Open browser console (F12) and run:

```javascript
// Test 1: Simple connection test
await testConnection()

// Test 2: Full AI test
await testAI()
```

### Step 4: Check Server Logs

In your terminal running `npm start`, you should see:

```
========== NEW REQUEST ==========
Timestamp: 2024-01-01T00:00:00.000Z
Request Body: {
  "message": "your question",
  "courseTitle": "...",
  "lessonTitle": "..."
}
================================
```

If you DON'T see this, the frontend isn't reaching the backend.

### Step 5: Critical - Check URL

❌ WRONG - Opening file directly:
```
file:///D:/New%20folder%20(5)/index.html
```

✅ CORRECT - Using local server:
```
http://localhost:3000
```

**You MUST access via `http://localhost:3000`, NOT `file://`**

### Step 6: Quick Fix Commands

```bash
# 1. Kill any running node processes (Windows)
taskkill /F /IM node.exe

# 2. Reinstall dependencies
rm -rf node_modules
npm install

# 3. Start fresh
npm start

# 4. Open browser to:
# http://localhost:3000
```

### Step 7: Test Endpoints Manually

Test with curl or browser:

```bash
# Test endpoint (no AI needed)
curl -X POST http://localhost:3000/api/test \
  -H "Content-Type: application/json" \
  -d '{"message":"test","lessonTitle":"test"}'

# Expected response:
# {"success":true,"reply":"✅ Server received..."}

# AI endpoint
curl -X POST http://localhost:3000/api/chat \
  -H "Content-Type: application/json" \
  -d '{
    "message":"what is javascript",
    "courseTitle":"JS Basics",
    "lessonTitle":"Introduction",
    "language":"english"
  }'
```

### Common Issues & Fixes

| Issue | Cause | Fix |
|-------|-------|-----|
| "Cannot connect" | Server not running | Run `npm start` |
| "CORS error" | Wrong URL | Use `http://localhost:3000` |
| "AI unavailable" | No API key | Add key to `.env` |
| No response | Wrong message field | Use `message` not `userMessage` |

### Browser Console Debugging

Open F12 Console and check:

```javascript
// 1. Is testConnection working?
await testConnection()  // Should return true

// 2. Check current lesson
getCurrentLessonContext()  // Should show lesson data

// 3. Manual fetch test
fetch('http://localhost:3000/api/test', {
  method: 'POST',
  headers: {'Content-Type': 'application/json'},
  body: JSON.stringify({message:'hi', lessonTitle:'test'})
}).then(r => r.json()).then(console.log)
```

### If Nothing Works

1. **Check Windows Firewall** - Allow Node.js through firewall
2. **Check port 3000** - Is another app using it?
3. **Try different browser** - Disable extensions
4. **Check antivirus** - Sometimes blocks localhost

### Working Checklist

- [ ] Server running (`npm start` shows "Server running on port 3000")
- [ ] API key in `.env` file
- [ ] Opening `http://localhost:3000` (not file://)
- [ ] Console shows "Testing backend connection..."
- [ ] Server logs show "========== NEW REQUEST =========="
- [ ] `testConnection()` returns `true`
- [ ] `testAI()` shows AI response

### Need More Help?

Check these in order:
1. Server terminal output
2. Browser console (F12)
3. Network tab in DevTools
4. Server logs with `console.log` added to `/api/chat`

---

**Most Common Fix:**
```bash
npm start
# Then open: http://localhost:3000
```
