# ☕ JavaLearningPlatform

> A full-stack, developer-focused platform to **Write, Run, and Master Java** — all in one place.
> Built with React, Vite, Node.js, Express, Prisma, and Monaco Editor.

![Platform Preview](https://via.placeholder.com/1200x500/0D0E15/6D28D9?text=JavaLearn+%E2%80%94+IDE+%2B+Notes+%2B+Learning+Hub)

---

## 🚀 Features

| Feature | Description |
|---|---|
| 🖥️ **Live Java IDE** | Monaco Editor (same as VS Code) with Java syntax highlighting. Compile & run code instantly using your local JDK. |
| 📝 **Notes System** | Create, edit, and organize Markdown notes by topic — inspired by Notion. |
| 📚 **Learning Hub** | Structured Java modules: Basics, OOP, Collections, Threads, and more. |
| 🔐 **JWT Auth** | Register/Login with JSON Web Tokens. Snippets and notes are saved per-user. |
| 💾 **Snippet Saving** | Save your favourite code snippets to the database and retrieve them anytime. |
| 🌑 **Dark Mode UI** | Ultra-high-contrast dark theme designed specifically for long coding sessions. |

---

## 🛠️ Tech Stack

**Frontend**
- ⚡ [Vite](https://vitejs.dev/) + [React](https://react.dev/) + TypeScript
- 🎨 [Tailwind CSS v3](https://tailwindcss.com/)
- 🖊️ [Monaco Editor](https://microsoft.github.io/monaco-editor/) (`@monaco-editor/react`)
- 🌐 [Axios](https://axios-http.com/) + [React Router DOM](https://reactrouter.com/)

**Backend**
- 🟢 [Node.js](https://nodejs.org/) + [Express.js](https://expressjs.com/) (TypeScript)
- 🔐 [JWT](https://jwt.io/) Authentication + [bcryptjs](https://www.npmjs.com/package/bcryptjs)
- 🗄️ [Prisma ORM](https://www.prisma.io/) + SQLite (zero-config database)

**Code Execution**
- ☕ **Local JDK** — Java code is compiled and run natively on your machine using `javac` + `java`.

---

## 📁 Project Structure

```
JavaLearningPlatform/
├── backend/                   # Node.js Express API
│   ├── prisma/
│   │   └── schema.prisma      # DB schema (User, Snippet, Note, KnowledgeModule)
│   ├── src/
│   │   ├── controllers/       # Auth, Snippets, Notes, Knowledge
│   │   ├── middlewares/       # JWT Auth Middleware
│   │   ├── routes/            # API route definitions
│   │   └── index.ts           # Express entry point
│   └── .env                   # Environment variables (not committed)
│
├── frontend/                  # React + Vite Application
│   ├── src/
│   │   ├── components/
│   │   │   ├── Editor.tsx     # Monaco Editor + Java Runner
│   │   │   ├── Notes.tsx      # Notes creation/editing UI
│   │   │   └── LearningHub.tsx# Learning module browser
│   │   ├── App.tsx            # Sidebar navigation + routing
│   │   └── index.css          # Tailwind base styles
│   └── tailwind.config.js     # Custom dark-mode theme
│
├── package.json               # Root concurrent start script
└── memory.md                  # Persistent development context
```

---

## ⚙️ Getting Started

### Prerequisites
- [Node.js v18+](https://nodejs.org/)
- [Java JDK 11+](https://adoptium.net/) installed and on your `PATH`

### 1. Clone the repository
```bash
git clone https://github.com/CH-USAMA/JavaLearningPlatform-.git
cd JavaLearningPlatform-
```

### 2. Install all dependencies
```bash
# Root concurrently runner
npm install

# Backend
cd backend && npm install && npx prisma generate && npx prisma db push
cd ..

# Frontend
cd frontend && npm install
cd ..
```

### 3. Configure the backend environment
Create a file at `backend/.env`:
```env
PORT=5000
JWT_SECRET=your_secret_key_here
```

### 4. Start the application (single command)
```bash
npm start
```

This starts **both** the backend (port `5000`) and frontend (port `5173`) concurrently.

Open **http://localhost:5173** in your browser.

---

## 🔌 API Endpoints

| Method | Route | Auth | Description |
|---|---|---|---|
| `POST` | `/api/auth/register` | ❌ | Register a new user |
| `POST` | `/api/auth/login` | ❌ | Login and get a JWT token |
| `POST` | `/api/snippets/run` | ❌ | Compile and run Java code |
| `GET` | `/api/snippets` | ✅ | Get all saved snippets |
| `POST` | `/api/snippets` | ✅ | Save a new snippet |
| `GET` | `/api/notes` | ✅ | Get all user notes |
| `POST` | `/api/notes` | ✅ | Create a new note |
| `GET` | `/api/knowledge` | ❌ | List all learning modules |

---

## 🔐 Security Notes
- JWT secrets are stored in `.env` (never committed to Git)
- Java code execution is sandboxed with a **10-second timeout** to prevent infinite loops
- Passwords are hashed using `bcryptjs`

---

## 🗺️ Roadmap

- [ ] Full Authentication UI (Login/Register pages)
- [ ] Snippet version history
- [ ] PDF export for Notes
- [ ] AI code explanation (OpenAI integration)
- [ ] Docker-based sandbox for more secure execution
- [ ] Deploy to production (Railway + Vercel)

---

## 👨‍💻 Author

**CH Usama** — Full-Stack Developer
- GitHub: [@CH-USAMA](https://github.com/CH-USAMA)

---

## 📄 License
MIT License — feel free to use, modify, and share!
