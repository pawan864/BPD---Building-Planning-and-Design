# BPD – Building Planning & Design Portal

> **"Plan Better. Design Smarter. Build a Sustainable Future."**

An enterprise **MERN Stack** web application for Civil Engineering, Architecture, Structural Documentation, 2D/3D BIM Visualization, Drawing Management, and Multi-Tier Statutory Approval Workflows.

---

## Tech Stack

- **Frontend:** React 18, Vite, JavaScript (ES6+), Tailwind CSS, React Router DOM, Axios, Lucide React, Recharts, Three.js / React Three Fiber / Drei, React Hook Form, Zod, jsPDF
- **Backend:** Node.js, Express.js, REST APIs, JWT Authentication, bcrypt.js, Multer
- **Database:** MongoDB with Mongoose ODM *(includes an automatic resilient local JSON store fallback under `backend/data_store/` when a local MongoDB instance isn't running, so every module works immediately out of the box)*

---

## Project Structure

```text
BPD Project/
├── backend/
│   ├── config/db.js               # MongoDB connection (Mongoose)
│   ├── controllers/               # REST API controllers
│   ├── middleware/                # JWT auth, RBAC authorize, Multer upload, error handlers
│   ├── models/                    # 10 Mongoose schemas (User, Project, ArchitecturalPlan, ...)
│   ├── routes/                    # Express routers
│   ├── utils/                     # Local JSON fallback store & seedData.js
│   ├── uploads/                   # Uploaded PDF/DWG/DXF/IFC/image drawings
│   ├── .env                       # PORT, MONGODB_URI, JWT_SECRET, NODE_ENV
│   └── server.js                  # Express API entry point
└── frontend/
    ├── src/
    │   ├── components/            # Sidebar, Header, FloorPlanEditor, 3D Studio, Document Modals
    │   ├── context/               # AuthContext, NotificationContext
    │   ├── pages/                 # All 17 portal pages
    │   ├── services/api.js        # Axios client with JWT interceptor
    │   └── App.jsx                # React Router routes & RBAC guards
    └── vite.config.js             # Vite dev server + /api and /uploads proxy
```

---

## Quick Start

### 1. Start the Backend API

```bash
cd backend
npm install
npm run dev
```

The API listens on `http://localhost:5000`. Configure MongoDB via `backend/.env`:

```env
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/bpd_portal
JWT_SECRET=bpd_secret_key_super_secure_civil_engineering_2025
NODE_ENV=development
```

### 2. Start the Frontend App

```bash
cd frontend
npm install
npm run dev
```

Open `http://localhost:5173`.

### 3. Production Build (Frontend)

```bash
cd frontend
npm run build
```

---

## Demo Accounts (Password: `password123`)

| Role | Email |
|------|-------|
| Admin | `admin@bpd.com` |
| Architect | `architect@bpd.com` |
| Civil Engineer | `civil@bpd.com` |
| Structural Engineer | `structural@bpd.com` |
| Approver | `approver@bpd.com` |
| Client | `client@bpd.com` |

You can also use the **1-Click Role Login Demo** buttons on the Login page or the **Test Role** dropdown in the top header.

---

## Key Pages (17)

1. Home / Landing Page (`/`)
2. Login Page (`/login`)
3. Registration Page (`/register`)
4. Dashboard (`/dashboard`)
5. Projects Directory (`/projects`)
6. Project Details (`/projects/:id`)
7. Architectural Planning — Interactive 2D Floor Plan Editor (`/architectural`)
8. 2D / 3D Design Studio — Three.js / React Three Fiber (`/studio`)
9. Structural Design — Beams, Columns, Slabs, Foundations, ETABS & Reviews (`/structural`)
10. Drawings & Documents — Upload, Preview, Download, Revisions (`/documents`)
11. Approval Management — Sequential Multi-Tier Sign-Off (`/approvals`)
12. Team Collaboration — Kanban Task Board & Discussions (`/collaboration`)
13. Reports & Analytics — Recharts + PDF Export (`/reports`)
14. Notifications (`/notifications`)
15. User Management — Admin RBAC Role & Status Controls (`/users`)
16. Settings (`/settings`)
17. User Profile (`/profile`)

> **Disclaimer:** Structural and civil design outputs in this portal are for coordination and preliminary review. Construction execution requires qualified registered Structural Engineer (SE) validation and compliance with applicable building codes.
