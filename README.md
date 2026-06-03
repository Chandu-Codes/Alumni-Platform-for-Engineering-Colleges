# 🎓 AlumniConnect - Engineering College Alumni Platform

A full-stack alumni association platform built with **Node.js + Express** (backend) and **React** (frontend).

---

## 🚀 Quick Start

### 1. Install Dependencies

```bash
# Install backend dependencies
cd backend
npm install

# Install frontend dependencies
cd ../frontend
npm install
```

### 2. Start Backend (Terminal 1)

```bash
cd backend
node server.js
# Server runs on http://localhost:5000
```

### 3. Start Frontend (Terminal 2)

```bash
cd frontend
npm start
# App opens on http://localhost:3000
```

---

## 🔐 Login Credentials

| Role    | Email                  | Password      |
|---------|------------------------|---------------|
| Admin   | admin@alumni.edu       | admin123      |
| Alumni  | rahul@alumni.edu       | password123   |
| Alumni  | priya@alumni.edu       | password123   |
| Alumni  | amit@alumni.edu        | password123   |
| Alumni  | sneha@alumni.edu       | password123   |

---

## 📋 Features

### 🔐 Authentication
- JWT-based login/register
- Role-based access (Admin / Alumni)
- Profile management

### 👥 Alumni Directory
- Search by name, company, designation
- Filter by batch year and branch
- View detailed profiles
- Connect with alumni

### 📅 Events
- View upcoming events with registration capacity
- Register/unregister for events
- Create new events
- Progress bar showing capacity

### 💼 Job Board
- Browse jobs posted by alumni
- Filter by job type (Full-time, Internship, etc.)
- Apply to jobs
- Post new opportunities

### 📰 News & Updates
- College news and alumni achievements
- Post news articles
- Category-based browsing

### 💬 Discussion Forum
- Create discussion posts
- Like/unlike posts
- Category filtering (Career, Industry, Batch, etc.)

### 🤝 Mentorship Program
- Browse available mentors
- Send mentorship requests with goals
- View mentor profiles and skills

### ❤️ Donations
- Select cause (Scholarships, Labs, Sports, Library)
- Choose donation amount or enter custom
- Simulated payment flow

### ⚙️ Admin Panel
- Platform statistics overview
- View all registered members
- Admin tools (announcements, exports, backup)

---

## 🗂️ Project Structure

```
alumni-platform/
├── backend/
│   ├── data/
│   │   └── store.js          # In-memory data store
│   ├── middleware/
│   │   └── auth.js           # JWT authentication
│   ├── routes/
│   │   ├── auth.js           # Login, register, profile
│   │   └── api.js            # Alumni, events, jobs, news, forum
│   ├── server.js             # Express server entry
│   └── package.json
├── frontend/
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/
│   │   │   ├── Sidebar.js    # Navigation sidebar
│   │   │   └── Toast.js      # Notification toasts
│   │   ├── context/
│   │   │   └── AuthContext.js # Global auth state
│   │   ├── pages/
│   │   │   ├── LoginPage.js
│   │   │   ├── Dashboard.js
│   │   │   ├── AlumniDirectory.js
│   │   │   ├── Events.js
│   │   │   ├── Jobs.js
│   │   │   ├── News.js
│   │   │   ├── Forum.js
│   │   │   ├── Profile.js
│   │   │   ├── Mentorship.js
│   │   │   ├── Donate.js
│   │   │   └── Admin.js
│   │   ├── App.js
│   │   ├── index.js
│   │   └── index.css         # All styles
│   └── package.json
└── README.md
```

---

## 🛠️ Tech Stack

**Backend:** Node.js, Express, JWT, bcryptjs  
**Frontend:** React 18, React Router v6, Axios  
**Styling:** Custom CSS with Google Fonts (Playfair Display + DM Sans)  
**Data:** In-memory store (no database required)

---

## 📝 Notes

- Data is stored in-memory and resets on server restart
- To persist data, replace `data/store.js` with a MongoDB/PostgreSQL integration
- The frontend proxies API calls to `localhost:5000` via the `proxy` field in `package.json`
