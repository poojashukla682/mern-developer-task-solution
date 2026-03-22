# MERN Flow AI App

A premium, end-to-end web application integrating a visual node interface (React Flow) with AI capabilities (OpenRouter) and full database persistence (MongoDB + Node/Express).

## Visual Demonstration
This application features a stunning dark mode UI inspired by modern developer tools. It provides an intuitive canvas allowing users to type prompts directly into a React Flow Input Node, visualize the connection to an AI Response Node, and trigger generation dynamically.

## Tech Stack
- Frontend: React (Vite), `@xyflow/react`, `lucide-react` for beautiful icons, and custom CSS for a glassmorphic dark-theme.
- Backend: Node.js, Express, Axios (to fetch OpenRouter API securely).
- Database: MongoDB (via Mongoose schemas).

## Setup & Running

This project comprises two parts: `frontend` and `backend`.

### 1. Backend Application
The backend safely communicates with the OpenRouter AI API and saves your conversations into MongoDB.

1. Open your terminal and navigate to the `backend` folder:
   ```bash
   cd backend
   npm install
   ```
2. Open the `backend/.env` file in your code editor.
3. Replace the `OPENROUTER_API_KEY` placeholder with your real API key (get a free one from https://openrouter.ai/keys).
   *(Note: Ensure you have a local MongoDB instance running at `mongodb://localhost:27017` or change `MONGODB_URI` to your MongoDB Atlas connection string).*
4. Start the server:
   ```bash
   node index.js
   ```
   *You'll see "Connected to MongoDB" and "Server is running on port 5000".*

### 2. Frontend Application
The frontend hosts the React app and custom CSS logic.

1. Open a **new** terminal window and navigate to the `frontend` folder:
   ```bash
   cd frontend
   npm install
   ```
2. Start the development server:
   ```bash
   npm run dev
   ```
3. Open your browser to the local link provided (usually `http://localhost:5173`).

---
### Usage
1. Click into the **Input Prompt** node on the left and type your question (e.g. "What is the capital of Japan?").
2. Click the **Run Flow** button at the bottom center.
3. You will see a beautiful loading animation while the backend fetches the AI response.
4. The AI's answer will appear in the **AI Response** node.
5. Click **Save** to persist the prompt and the response into your MongoDB database!
