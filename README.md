#  ZCoder – Real-Time Collaborative Coding Platform

ZCoder is a secure **AI-powered full-stack collaborative coding platform** designed for learners, developers, and problem solvers. It features a **real-time code editor**, **interactive rooms for peer collaboration**, **AI-driven assistance**, personalized profiles, and bookmarking of problems. With **robust backend integration**, optimized queries, and a **modern responsive UI**, ZCoder ensures an engaging and seamless coding experience. 

---

## 📖 About the Website

- **Modern & Responsive UI** – Built with Next.js, Tailwind CSS, and TypeScript for a smooth, intuitive user experience.  
- **Real-Time Collaboration** – Join private/public coding rooms with synchronized code editors, chat, and live results powered by WebSockets.  
- **AI Assistance** – Integrated with Google Gemini API and Rapid AI for instant problem analysis, code suggestions, and intelligent hints.  
- **Problem-Solving Hub** – Access curated coding problems, track history, bookmark questions, and revisit past attempts.  
- **Secure Authentication** – JWT-based login system ensuring safe and scalable user management.  
- **Performance & Optimization** – Stable backend using Express, MongoDB, and Mongoose with efficient query handling.  
- **Interactive Profiles** – Personalized dashboards with saved snippets, progress tracking, and analytics.  
- **Peer Learning** – Commenting and feedback system for knowledge sharing within rooms and particular problems.  

---

## 🔄 Workflow

1. **Sign Up / Login** – Secure authentication with JWT tokens.  
2. **Explore Problems** – Browse coding challenges, filter by difficulty, and bookmark interesting ones.  
3. **AI Assistance** – Use integrated AI to analyze problems, suggest solutions, or debug code snippets.  
4. **Solve in Real-Time Editor** – Write and run code directly with Judge0 integration for multiple languages.  
5. **Join Collaboration Rooms** – Public or private rooms with synchronized editor and real-time chat for peer learning.  
6. **Comment & Feedback** – Share ideas, give feedback, or discuss solutions with peers.  
7. **Profile & History Tracking** – View solved problems, revisited attempts, and bookmarked challenges.  
8. **Save Snippets & Notes** – Store useful code snippets or explanations for quick future reference.  
9. **Analytics & Insights** – Track coding activity, monitor progress, and identify strengths/weaknesses.  
10. **Seamless Backend Integration** – Stable performance with Express, MongoDB, and optimized queries.  

---

## 📸 Screenshots & Features

### Home Page
Clean, modern landing page introducing ZCoder. Quick navigation to core features.  
![Home Page](frontend/public/screenshots/HomePage.png)  

### Login / Register
Simple entry point for authentication with secure routing.  
![Login/Register](frontend/public/screenshots/LoginRegister.png)  

### Register Page
Secure signup with credentials validation before saving.  
![Register](frontend/public/screenshots/Register.png)  

### Login Page
Secure login with JWT, ensuring authenticated access.  
![Login](frontend/public/screenshots/Login.png)  

### Dashboard
Responsive left navbar with quick access to all features. Personalized layout displaying user options.  
![Dashboard](frontend/public/screenshots/Dashboard.png)  

### Problems Page
Filter problems by difficulty and tags. Includes bookmarking, commenting, solve option and pagination.  
![Problems](frontend/public/screenshots/Problems.png)  

### Comments Section
Interactive peer learning with feedback and timestamps.  
![Comments](frontend/public/screenshots/comments.png)  

### Solve Problem
Problem description with input test cases and users answer will be verified using judge 0 api via backend.  
![Solve Problem](frontend/public/screenshots/SolveProblem.png)  

### Open Editor
Practice coding in 10+ languages with instant I/O and Monaco editor option of saving the snippets copy and pasting the output.  
![Open Editor](frontend/public/screenshots/openeditor.png)  
![Multi-language Editor](frontend/public/screenshots/multilanguageeditor.png)  

### Saved Snippets
Store, manage, and delete saved code snippets.  
![Saved Snippets](frontend/public/screenshots/SavedSnippets.png)  

### Ask AI
Integrated with Google Gemini API for AI-powered coding help.  
![Ask AI](frontend/public/screenshots/AskAI.png)  

### Bookmarks
Quick access to saved problems with remove/solve options.  
![Bookmarks](frontend/public/screenshots/Bookmark.png)  

### Rooms Page
Create structured public/private rooms by unique name and description for collaboration .  
![Rooms](frontend/public/screenshots/ZcoderRooms.png)  

### Room Collaborative Editor
Room description and name and owners name at top with Multi-language synced editor with shared input/output also option of deleting anmd leaving the room.  
![Collaborative Editor](frontend/public/screenshots/Collaborativeeditor.png)  

### Realtime Chat Features
Real-time messaging with active participants display.  
![Chat Room](frontend/public/screenshots/ChatRoom.png)  

### Profile Page
Responsive profile with picture updation, username and bio updates.  
![Profile](frontend/public/screenshots/Profile.png)  

### Problem History & Analysis
Pie chart showing solved problems till date by difficulty for progress tracking.  
![Problem Analysis](frontend/public/screenshots/ProblemsAnalysis.png)  

---

## ⚙️ Tech Stack

**Frontend:** React, Next.js, TypeScript, TailwindCSS, Monaco Editor, Lucide React Icons  

**Backend & Database:** Node.js, Express.js, MongoDB, Mongoose, JWT Authentication, Multer (image uploads)  

**Real-Time & APIs:** WebSockets (real-time chat & editor sync), Judge0 API (multi-language code execution), Google Gemini API, RapidAPI (AI-powered assistance)  

**Data Visualization:** Recharts (graphs & analytics)  

**Other Tools:** ESLint, Prettier (clean code), Optimized queries & error handling for stability  

---

## 🚀 Installation & Setup

Follow these steps to run the project locally:

### 1. Clone the Repository
```bash
git clone https://github.com/imrishu18/Zcoder-Real-Time-Collaborative-Code-Platform.git
cd Zcoder-Real-Time-Collaborative-Code-Platform
```
### 2. Backend Setup
```bash
cd backend
npm install
```
### 3. Create a .env file inside the backend root directory and add the following:
```bash
PORT=5000
MONGO_URI=your_mongodb_connection
JWT_SECRET=mysecretkey
RAPIDAPI_KEY=your_rapid_api_key
```
### 4. Run the backend server:
```bash
npm run dev
```
### 5. Frontend Setup
```bash
cd frontend
npm install
```
### 6. Create a .env.local file inside the frontend root directory and add the following:
```bash
NEXT_PUBLIC_API_URL=http://localhost:5000
NEXT_PUBLIC_SOCKET_URL=ws://localhost:5000
NEXT_PUBLIC_GEMINI_API_KEY=your_gemini_api_key
```
### 7.Run the frontend:
```bash
npm run dev
```
### 8. Access the Application
Open your browser and go to:
👉 http://localhost:3000

## 👨‍💻 Author

Developed by Rishu Raj

