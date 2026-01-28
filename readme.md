MERN AI Flow App

A full-stack MERN application that allows users to enter a promotional message and see it processed through an AI flow, with results reflected live in an online store preview. Messages are processed via an AI API and can be saved to the database.
---
## Tech Stack

### Frontend

React (Vite)
React Flow (Node-based UI)
Fetch API

### Backend

Node.js
Express.js
MongoDB with Mongoose
AI API Integration (OpenAI / OpenRouter)

### Database

MongoDB Atlas

### Deployment

Frontend: Vercel
Backend: Render

---

## Features

- Enter a message in the dashboard (e.g., **"Sale 50% Off"**)  
- AI processes the message  
- Live preview updates instantly  
- Message + response saved to MongoDB  
- Visual node-based flow interface  

---

## Project Structure
root
├── client   → React Frontend
└── server   → Express Backend

## Local Setup
Clone Repository

git clone https://github.com/mehaksaxena/AI-FLOW-APP.git
cd YOUR_REPO


## Backend Setup
cd server
npm install

## Create a .env file inside server:
MONGO_URI=your_mongodb_connection_string
OPENAI_API_KEY=your_api_key

## Start backend:

node index.js
Backend runs at:
http://localhost:5050

## Frontend Setup

cd ../client
npm install

## Start frontend:
npm run dev

Frontend runs at:
http://localhost:5173

## API Endpoints
- POST /api/ask-ai

Sends user prompt to AI and returns generated response.
{
  "prompt": "Sale 50% Off"
}

{
  "answer": "Big News! Enjoy 50% Off Storewide..."
}

- POST /api/save

Saves prompt and AI response to MongoDB.

{
  "prompt": "Sale 50% Off",
  "response": "Big News! Enjoy 50% Off..."
}
