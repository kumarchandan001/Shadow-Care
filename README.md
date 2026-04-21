# 🛡️ Shadow Care System

A scalable full-stack web application designed to help **sole earners remotely manage the care of their aging parents**. The system acts as a digital proxy of the caregiver by automating reminders, collecting simple responses, and making decisions using rule-based logic.

---

## 🏗️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18 (Vite) |
| Backend | Node.js + Express.js |
| Database | MongoDB (Mongoose ODM) |
| Scheduler | node-cron |
| Auth | JWT (jsonwebtoken + bcryptjs) |

---

## 📁 Project Structure

```
shadow-care/
├── backend/
│   ├── config/db.js              # MongoDB connection
│   ├── middleware/auth.js         # JWT auth middleware
│   ├── models/                   # Mongoose schemas (User, Parent, Schedule, Response, Alert)
│   ├── routes/                   # REST API route handlers
│   ├── services/                 # Business logic (reminder, decision engine, alerts)
│   ├── server.js                 # Express entry point
│   └── .env                      # Environment variables
├── frontend/
│   ├── src/
│   │   ├── components/           # Reusable UI components
│   │   ├── pages/                # Page-level components
│   │   ├── context/              # React Context (Auth)
│   │   ├── services/             # API client (Axios)
│   │   ├── App.jsx               # Router setup
│   │   └── index.css             # Design system
│   ├── index.html
│   └── vite.config.js
└── README.md
```

---

## 🚀 How to Run Locally

### Prerequisites
- **Node.js** v18+ installed
- **MongoDB** running locally on `mongodb://127.0.0.1:27017`

### 1. Clone the Repository
```bash
git clone <repository-url>
cd shadow-care
```

### 2. Start the Backend
```bash
cd backend
npm install
npm run dev
```
The API will be running at **http://localhost:5000**

### 3. Start the Frontend
```bash
cd frontend
npm install
npm run dev
```
The app will open at **http://localhost:3000**

---

## 📡 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/signup` | Register new user |
| POST | `/api/auth/login` | Login, returns JWT |
| GET | `/api/parents` | List user's parents |
| POST | `/api/parents` | Add a parent |
| DELETE | `/api/parents/:id` | Remove a parent |
| GET | `/api/schedules` | List today's schedules |
| POST | `/api/schedules` | Create a schedule |
| DELETE | `/api/schedules/:id` | Delete a schedule |
| GET | `/api/dashboard` | Aggregated dashboard data |
| POST | `/api/responses` | Submit "taken"/"not_taken" |
| GET | `/api/alerts` | List all alerts |
| PATCH | `/api/alerts/:id/resolve` | Resolve an alert |
| GET | `/api/health` | Health check |

---

## 🧠 Decision Engine Rules

| Condition | Action |
|-----------|--------|
| Response = "taken" | Mark task as **completed** ✅ |
| Response = "not_taken" | Create **warning** alert ⚠️ |
| No response within 30 min | Resend reminder 🔄 |
| Still no response (60 min) | Create **critical** alert 🚨, mark as **missed** |

---

## 📊 Database Collections

- **Users** — Caregiver accounts
- **Parents** — Aging parent profiles
- **Schedules** — Daily care tasks (medicine, meals)
- **Responses** — User answers (taken/not taken)
- **Alerts** — Warning and critical notifications

---

## 🇮🇳 Future Scope (India-Friendly)

- 🎙️ Voice-based interaction in regional languages
- 📞 Missed call confirmation system
- 🌐 Multi-language UI support
- 📲 WhatsApp/SMS integration
- 🏥 Doctor appointment tracking

---

## 📄 License

This project is for educational and demonstration purposes.
