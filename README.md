# CareerTrack — Job Application Tracking System

**CareerTrack** is a full-stack **MERN** (MongoDB, Express.js, React.js, Node.js) web application designed for students and job seekers to organize, track, and analyze their entire job application journey from a single clean SaaS-style dashboard.

> Built as a **MERN Stack Technical Assessment** submission for **Frigga**.

---

## Table of Contents

- [Key Features](#key-features)
- [Tech Stack](#tech-stack)
- [Project Architecture](#project-architecture)
- [Environment Variables](#environment-variables)
- [Setup & Running Locally](#setup--running-locally)
- [API Documentation](#api-documentation)
- [Testing](#testing)
- [Screenshots](#screenshots)
- [Code0 AI Usage Documentation](#code0-ai-usage-documentation)
- [Known Limitations](#known-limitations)
- [GitHub Upload Instructions](#github-upload-instructions)
- [Interview Explanation Guide](#interview-explanation-guide)

---

## Key Features

### 1. Real-Time Analytics Dashboard
- Live KPI cards powered by MongoDB aggregation pipelines (`GET /api/applications/stats`):
  - **Total Applications**
  - **Applied**
  - **Interviews**
  - **Offers**
  - **Rejections**
- Interactive **Status Distribution Bar Chart** (Recharts) and percentage breakdown bars
- Conversion metrics (**Response Rate**, **Interview Rate**, **Offer Rate**)
- Breakdown pills by job type (**Full-time**, **Internship**, **Part-time**)
- **Recent Applications** table (latest 5 entries)
- **Quick Add Application** button

### 2. Full CRUD Job Application Management
- **Create**: Add job applications with full client-side and server-side validation
- **Read**: View all applications (with **Table** and **Card Grid** view toggle) and open dedicated detail pages
- **Update**: Edit all application fields or perform quick inline status updates directly from the table or details page
- **Delete**: Safe delete flow with accessible confirmation modal (`Escape` key and backdrop dismiss)

### 3. Search, Filter, Sort & Export
- Debounced server-side search by **company name** or **job title** (with safe regex escaping)
- Server-side filtering by **status** (`Applied`, `Shortlisted`, `Interview`, `Offered`, `Rejected`)
- Server-side filtering by **job type** (`Full-time`, `Internship`, `Part-time`)
- Server-side sorting by **application date** (newest/oldest), **company name** (A–Z / Z–A), or **recently added**
- One-click **Clear Filters** reset
- **Export CSV** for the currently filtered list of applications

### 4. Polish & UX
- Responsive sidebar with mobile slide-out drawer navigation
- Live backend & MongoDB connection status indicator in the sidebar
- Toast notifications for success, error, and info feedback
- Loading indicators, empty states, and retryable error banners
- Safe external URL handling (`http://` and `https://` only)

---

## Tech Stack

| Layer | Technologies |
| --- | --- |
| **Frontend** | React 18, Vite, JavaScript (ESM), React Router DOM v7, Axios, Recharts, Lucide React, CSS3 (Custom Properties) |
| **Backend** | Node.js, Express.js, Helmet, CORS, Morgan, dotenv |
| **Database** | MongoDB, Mongoose |
| **Testing** | Vitest, Supertest, MongoDB Memory Server, React Testing Library, jsdom |
| **Tooling** | Git, GitHub, VS Code, Google Antigravity, Code0 VS Code Extension |

---

## Project Architecture

```text
frigga/
├── client/                         # React + Vite frontend
│   ├── src/
│   │   ├── components/             # Reusable UI components
│   │   │   ├── ApplicationCard.jsx
│   │   │   ├── ApplicationForm.jsx
│   │   │   ├── ApplicationTable.jsx
│   │   │   ├── ConfirmationModal.jsx
│   │   │   ├── DashboardStatCard.jsx
│   │   │   ├── EmptyState.jsx
│   │   │   ├── ErrorMessage.jsx
│   │   │   ├── FilterDropdown.jsx
│   │   │   ├── Layout.jsx
│   │   │   ├── LoadingSpinner.jsx
│   │   │   ├── Navbar.jsx
│   │   │   ├── SearchBar.jsx
│   │   │   ├── Sidebar.jsx
│   │   │   ├── StatusBadge.jsx
│   │   │   ├── StatusDistributionChart.jsx
│   │   │   └── ToastContainer.jsx
│   │   ├── context/
│   │   │   └── ToastContext.jsx    # Global notification state
│   │   ├── hooks/
│   │   │   ├── useApplications.js  # API fetching hook for list/filter/sort
│   │   │   └── useDebounce.js      # Search input debouncing
│   │   ├── pages/
│   │   │   ├── AddApplicationPage.jsx
│   │   │   ├── ApplicationDetailsPage.jsx
│   │   │   ├── ApplicationsPage.jsx
│   │   │   ├── DashboardPage.jsx
│   │   │   ├── EditApplicationPage.jsx
│   │   │   └── NotFoundPage.jsx
│   │   ├── services/
│   │   │   ├── api.js              # Axios instance + error normalization interceptor
│   │   │   └── applicationService.js
│   │   ├── styles/                 # Modular CSS3 stylesheets
│   │   │   ├── applications.css
│   │   │   ├── components.css
│   │   │   ├── dashboard.css
│   │   │   ├── global.css
│   │   │   ├── layout.css
│   │   │   └── variables.css
│   │   ├── tests/
│   │   │   ├── components.test.jsx
│   │   │   └── setup.js
│   │   ├── utils/
│   │   │   ├── constants.js
│   │   │   ├── formatters.js
│   │   │   └── validators.js
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── .env.example
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
│
├── server/                         # Express + MongoDB REST API
│   ├── config/
│   │   └── db.js                   # Mongoose connection & status helper
│   ├── controllers/
│   │   └── applicationController.js
│   ├── middleware/
│   │   ├── errorHandler.js         # Centralized error normalization
│   │   ├── notFound.js             # 404 handler for unknown routes
│   │   └── validateApplication.js  # Request & query validation
│   ├── models/
│   │   └── Application.js          # Mongoose schema, enums, URL validation & indexes
│   ├── routes/
│   │   └── applicationRoutes.js    # /stats registered before /:id
│   ├── tests/
│   │   └── applications.test.js    # Vitest + Supertest API integration tests
│   ├── utils/
│   │   ├── ApiError.js
│   │   ├── asyncHandler.js
│   │   ├── helpers.js
│   │   └── seed.js                 # Optional manual seed script
│   ├── .env.example
│   ├── app.js                      # Express app factory (testable)
│   ├── package.json
│   ├── server.js                   # Server bootstrap & graceful shutdown
│   └── vitest.config.js
│
├── .env.example
├── .gitignore
├── package.json                    # Convenience workspace scripts
└── README.md
```

---

## Environment Variables

Copy the example environment files and fill in your values. **Never commit real `.env` files to GitHub.**

### Backend (`server/.env`)
```env
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://127.0.0.1:27017/careertrack
CLIENT_URL=http://localhost:5173
```

For **MongoDB Atlas**, set `MONGODB_URI` to your connection string:
```env
MONGODB_URI=mongodb+srv://<username>:<password>@<cluster-url>/careertrack?retryWrites=true&w=majority
```

### Frontend (`client/.env`)
```env
VITE_API_BASE_URL=http://localhost:5000/api
```
> During local development, Vite also proxies `/api` requests to `http://localhost:5000` (configured in `client/vite.config.js`).

---

## Setup & Running Locally

### Prerequisites
- **Node.js** `>= 18.0.0`
- **npm** `>= 9.0.0`
- **MongoDB** (local MongoDB Community Server or a free MongoDB Atlas cluster)

### 1. Install Dependencies
```bash
cd server && npm install
cd ../client && npm install
cd ..
```

### 2. Configure Environment Files
```bash
# PowerShell
Copy-Item server\.env.example server\.env
Copy-Item client\.env.example client\.env
```
Update `server/.env` with your real `MONGODB_URI`.

### 3. (Optional) Seed Sample Data
If you want to populate your MongoDB database with 8 sample applications for exploring the dashboard:
```bash
npm run seed
```
> Note: The server does **not** automatically inject sample data; it always reads live records from MongoDB.

### 4. Start the Backend Server
```bash
npm run dev:server
```
Backend runs at `http://localhost:5000` (`GET /api/health` confirms DB connectivity).

### 5. Start the Frontend Dev Server
In a second terminal:
```bash
npm run dev:client
```
Frontend runs at `http://localhost:5173`.

### 6. Production Build (Frontend)
```bash
npm run build
```

---

## API Documentation

Base URL: `http://localhost:5000/api`

| Method | Endpoint | Description |
| --- | --- | --- |
| `GET` | `/health` | Health check returning API & MongoDB connection state |
| `GET` | `/applications/stats` | Aggregated dashboard statistics and 5 most recent applications |
| `GET` | `/applications` | List all applications with optional search, filter, and sort |
| `GET` | `/applications/:id` | Fetch single application by MongoDB ObjectId |
| `POST` | `/applications` | Create a new job application |
| `PUT` | `/applications/:id` | Update full details or partial fields (e.g., `{ "status": "Interview" }`) |
| `DELETE` | `/applications/:id` | Delete an application by ID |

### Query Parameters for `GET /api/applications`
- `search` — Case-insensitive partial match against `companyName` or `jobTitle`
- `status` — `Applied`, `Shortlisted`, `Interview`, `Offered`, or `Rejected`
- `jobType` — `Full-time`, `Internship`, or `Part-time`
- `sortBy` — `applicationDate` (default), `createdAt`, `companyName`, `jobTitle`, or `status`
- `order` — `desc` (default) or `asc`

### Example `POST /api/applications` Request
```json
{
  "companyName": "Frigga Labs",
  "jobTitle": "MERN Stack Developer",
  "jobType": "Full-time",
  "location": "Bengaluru, India",
  "applicationDate": "2026-12-20",
  "status": "Applied",
  "jobDescription": "Build scalable web applications with React, Node.js, Express, and MongoDB.",
  "jobPostingUrl": "https://example.com/jobs/mern-developer",
  "hrContact": "Hiring Team (hr@example.com)",
  "notes": "Completed technical assessment."
}
```

### Error Handling
All errors follow a consistent JSON structure:
```json
{
  "success": false,
  "message": "Validation failed.",
  "errors": [
    { "field": "companyName", "message": "Company name is required." }
  ]
}
```
Handled status codes: `400` (validation errors, malformed JSON, invalid ObjectId), `404` (application or route not found), `409` (duplicate key), `503` (MongoDB unavailable), `500` (unexpected server error).

---

## Testing

Run all fast automated tests (backend validation/route/schema + frontend component/validator tests):
```bash
npm test
```

Run backend API validation, schema & route tests only (`server/tests/validation-and-routes.test.js`):
```bash
npm run test:server
```

Run full MongoDB CRUD & aggregation integration tests (`server/tests/applications.test.js`):
```bash
npm run test:server:integration
```
> **Note on `mongodb-memory-server`:** Postinstall download is disabled in `server/package.json` (`disablePostinstall: true`) so `npm install` stays fast on Windows (the Windows MongoDB 7 binary is ~600 MB). To run integration tests against an existing MongoDB instance without downloading the binary, set `MONGODB_URI_TEST` before running `npm run test:server:integration`.

Run frontend component & validator tests only (Vitest + React Testing Library):
```bash
npm run test:client
```

### What Is Verified
- Application creation, listing, editing (full & status-only), and deletion
- Server-side search (company & title, special-character safe), filtering, and sorting
- MongoDB aggregation stats calculation (`total`, `applied`, `shortlisted`, `interviews`, `offers`, `rejections`, rates, recent list)
- Invalid MongoDB ObjectId (`400`), missing fields (`400`), invalid status/URL (`400`), nonexistent ID (`404`), malformed JSON (`400`), unknown route (`404`)
- Frontend form validation, confirmation modal actions, search bar clearing, status badges, stat cards, and URL sanitization

---

## Screenshots

> Add actual screenshots of your running application before submitting:

| View | Screenshot Placeholder |
| --- | --- |
| Dashboard Overview | `![Dashboard Screenshot](./docs/screenshots/dashboard.png)` |
| Applications Table & Filters | `![Applications Table](./docs/screenshots/applications-table.png)` |
| Applications Card Grid | `![Applications Cards](./docs/screenshots/applications-cards.png)` |
| Application Details View | `![Application Details](./docs/screenshots/application-details.png)` |
| Add / Edit Application Form | `![Application Form](./docs/screenshots/application-form.png)` |
| Mobile Responsive View | `![Mobile View](./docs/screenshots/mobile-view.png)` |

---

## Code0 AI Usage Documentation

> **Important:** Per Frigga's assessment instructions, do **not** fabricate Code0 usage. Complete the table below with the **actual** prompts, changes, and outcomes after performing 3–5 tasks using the **Code0 VS Code Extension**.

| # | Date | Code0 Activity Area | Files Involved | Actual Prompt / Task Given to Code0 | Outcome / What You Verified & Changed |
| --- | --- | --- | --- | --- | --- |
| 1 | _YYYY-MM-DD_ | Project Architecture Review | `server/app.js`, `client/src/App.jsx` | _[Fill in actual Code0 prompt]_ | _[Fill in actual result & takeaways]_ |
| 2 | _YYYY-MM-DD_ | React Component Development / Refinement | `client/src/components/...` | _[Fill in actual Code0 prompt]_ | _[Fill in actual result & takeaways]_ |
| 3 | _YYYY-MM-DD_ | Express API / Validation Enhancement | `server/controllers/...`, `server/middleware/...` | _[Fill in actual Code0 prompt]_ | _[Fill in actual result & takeaways]_ |
| 4 | _YYYY-MM-DD_ | MongoDB Integration / Debugging | `server/config/db.js`, `server/models/Application.js` | _[Fill in actual Code0 prompt]_ | _[Fill in actual result & takeaways]_ |
| 5 | _YYYY-MM-DD_ | Refactoring & Additional Tests | `server/tests/...`, `client/src/tests/...` | _[Fill in actual Code0 prompt]_ | _[Fill in actual result & takeaways]_ |

---

## Known Limitations

- **No authentication / multi-user accounts:** Built as a single-user personal tracker to keep focus on core MERN architecture and CRUD/analytics requirements.
- **No pagination yet:** `GET /api/applications` returns all matching applications (fast for dozens to a few hundred entries; pagination would be the next step for thousands of records).
- **Local MongoDB setup required for persistence:** No hard-coded database credentials are included; users must provide a valid `MONGODB_URI` in `server/.env`.
- **Single-stage status history:** Tracks current application status and `updatedAt` timestamp rather than a full multi-event status audit timeline.

---

## GitHub Upload Instructions

1. Initialize Git in the project root (if not already initialized):
   ```bash
   git init
   git branch -M main
   ```
2. Verify `.env` files and `node_modules/` are ignored:
   ```bash
   git status
   ```
3. Stage and commit your code:
   ```bash
   git add .
   git commit -m "feat: complete CareerTrack MERN job application tracker"
   ```
4. Create a new empty repository on GitHub (e.g., `careertrack-mern`), then link and push:
   ```bash
   git remote add origin https://github.com/<your-username>/careertrack-mern.git
   git push -u origin main
   ```

---

## Interview Explanation Guide

Use these concise talking points when walking through CareerTrack in an interview:

1. **Architecture & Separation of Concerns:**
   - The project is split into `client/` (React + Vite) and `server/` (Express + Mongoose).
   - On the backend, routes (`applicationRoutes.js`) delegate to validation middleware (`validateApplication.js`), controllers (`applicationController.js`), and the Mongoose model (`Application.js`). Errors flow through `asyncHandler` into a single centralized `errorHandler.js`.
2. **Why `/stats` Is Registered Before `/:id`:**
   - In Express, routes match top-to-bottom. Putting `router.get('/stats', ...)` before `router.route('/:id')` prevents Express from treating `"stats"` as a MongoDB ObjectId and returning a `400 CastError`.
3. **Real MongoDB Aggregations:**
   - Dashboard counts are calculated directly inside MongoDB using `$group` aggregation pipelines executed concurrently with `Promise.all` (alongside the 5 most recent documents), ensuring accurate, fast statistics without downloading the full collection.
4. **Input Validation & Security Hygiene:**
   - Validation runs on both frontend (instant UX feedback) and backend (security & integrity). `pickApplicationFields` prevents mass-assignment, `escapeRegex` protects search queries from regex injection/ReDoS, `isValidHttpUrl` blocks `javascript:` URLs, and `helmet` + configured `cors` add baseline HTTP protection.
5. **Frontend State & UX Patterns:**
   - Custom hooks (`useApplications`, `useDebounce`) keep page components clean and prevent excessive API calls while typing. The Axios interceptor normalizes error payloads so UI components always render clear messages.
