
```markdown
# 📝 MERN Todo App

A full-stack **Task Manger Application** built with **React (Vite)**, **Node.js**, **Express**, and **MongoDB**.  
Features task creation, editing, filtering, search, and status management.

---

## 🚀 Features
- Add, edit, delete tasks
- Task status: `Pending`, `In Progress`, `Completed`
- Search & filter tasks
- Responsive UI with **TailwindCSS**
- API built with **Node.js + Express**
- MongoDB for persistence
- Clean code with custom hooks (`useTodos`)

---

## 📂 Project Structure
```

todo/
├── backend/         # Express + MongoDB backend
│   ├── server.js
│   ├── routes/
│   ├── models/
│   ├── controllers/
│   ├── .env         # environment variables (ignored)
│   └── .env.example # sample env file
├── frontend/        # React (Vite) frontend
│   ├── src/
│   ├── public/
│   └── vite.config.js
├── .gitignore
├── package.json     # root scripts
└── README.md

````

---

## ⚙️ Installation

### 1️⃣ Clone the repository
```bash
git clone https://github.com/Muhammed-Salih-PK/Task-Manager.git
cd todo
````

### 2️⃣ Backend Setup

```bash
cd backend
npm install
cp .env.example .env
# Edit .env with your MongoDB URI & PORT
npm start
```

### 3️⃣ Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

---

## 🔑 Environment Variables

Create a `.env` file inside **backend/**:

```env
PORT=5000
MONGO_URI=mongodb+srv://<username>:<password>@cluster0.mongodb.net/todo
```

👉 Don’t commit `.env`.
Instead, commit `.env.example` like this:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string_here
```

---

## 📜 Scripts

At the root level:

```bash
# Build frontend
npm run build

# Start backend server
npm start
```

Frontend scripts (inside `frontend/`):

```bash
npm run dev   # start dev server
npm run build # build for production
```

---

## 📄 License

This project is licensed under the **MIT License**.

```