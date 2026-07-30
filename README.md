# CodeArena+ 🚀

An AI-powered real-time coding platform built with a modern microservices architecture (React, Node.js, and Spring Boot). Designed as a comprehensive classroom management system and battle-tested competitive programming arena.

## 🌟 Features

- **Role-Based Access Control (RBAC):** Distinct tiers for Students, Class Advisors, and Admins.
- **AI Code Coach:** OpenAI integration to summarize bugs, debug logic errors, and guide students without spoon-feeding answers.
- **Live Code Execution:** Fast compilation for C, Java, and Python against specific test-cases utilizing the Judge0 API.
- **Real-Time Global Leaderboard:** WebSocket integration (Spring Boot) instantly pushes points and ranking updates to all connected users seamlessly.
- **Battle Mode:** A 1v1 live competitive mode where the first user to submit a passing solution takes the points.

## 🏗️ Architecture

- **Frontend:** React 18, Vite, Tailwind CSS, Monaco Editor
- **Primary API (Auth/Logic):** Node.js, Express.js, MongoDB (Mongoose)
- **Real-Time Server (WebSockets):** Java Spring Boot, STOMP

## 🚀 Installation & Setup

1. **Clone the repository:**
```bash
git clone https://github.com/YAGAVI2006/-CodeArena.git
cd -CodeArena
```

2. **Setup Node.js Backend:**
```bash
cd server
npm install
cp .env.example .env 
# Add your MongoDB URI, JWT Secret, RapidAPI Key (Judge0), and OpenAI API Key.
npm run dev
```

3. **Setup Spring Boot Backend:**
```bash
cd ../codearena-backend
./gradlew bootRun
```

4. **Setup React Frontend:**
```bash
cd ../client
npm install
npm run dev
```

Your frontend will be running on `http://localhost:5173/`. 

## 🔐 Environment Variables (.env)
*Never commit your `.env` file to version control.*
```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
OPENAI_API_KEY=your_openai_api_key
JUDGE0_API_KEY=your_rapidapi_judge0_key
```
