** AI-Powered Support Assistant **

A full-stack AI-powered support assistant built using **React.js, Node.js (Express), SQLite**, and a document-based AI response system.

The assistant answers user queries strictly based on provided product documentation, maintains session-wise context, and stores all conversations in SQLite.

---

## Features

### AI Chat Interface
- Real-time chat UI built with React
- User + Assistant message display
- Loading indicator while AI responds
- Clean chat interface

### Session Management
- Unique session ID generated on first load
- Stored in localStorage
- Conversation continues in same session
- New chat option available

### Document-Based AI Responses
- Answers strictly from `docs.json`
- No hallucination or guessing

### Context-Aware Conversations
- Maintains last 5 user+assistant message pairs
- Context fetched from SQLite database
- Improves response relevance

### SQLite Storage
- Session-wise conversation history stored
- Persistent message storage
- Database-driven context retrieval

### REST API
- `POST /api/chat` → chat with assistant
- `GET /api/conversations/:sessionId` → fetch chat history
- `GET /api/sessions` → list sessions

### Rate Limiting & Error Handling
- Request rate limiting per IP
- Clean error responses
- Handles DB and API failures

---

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React.js |
| Backend | Node.js + Express |
| Database | SQLite |
| AI | Document-based LLM logic |
| Storage | SQLite |

---

## Project Structure
ai-support-assistant
│
├── backend
│ ├── config
│ ├── data
│ ├── middleware
│ ├── routes
│ ├── services
│ ├── utils
│ └── server.js
│
├── frontend
│ ├── public
│ └── src
│
└── README.md

## ⚙️ Setup Instructions

### 1️⃣ Clone Repository
git clone <repo-url>
cd ai-support-assistant
### 2️⃣ Backend Setup
cd backend
npm install
node server.js
Backend runs on:
http://localhost:5000
### 3️⃣ Frontend Setup
Open new terminal:
cd frontend
npm install
npm start
Frontend runs on:
http://localhost:3000
## 🧪 Testing the Assistant
### Valid Query
How can I reset my password?
Response:
Users can reset password from Settings > Security.
### Outside Documentation
What is your office location?
Response:
Sorry, I don’t have information about that.
