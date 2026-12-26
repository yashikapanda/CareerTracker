<!-- # CareerTrack — Job Application Tracking System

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
   - Custom hooks (`useApplications`, `useDebounce`) keep page components clean and prevent excessive API calls while typing. The Axios interceptor normalizes error payloads so UI components always render clear messages. -->



# CareerTrack — Job Application Tracking System

A full-stack MERN application that helps users organize, track, and manage their job applications through a centralized dashboard.

**Project:** CareerTrack  
**Assessment:** Frigga MERN Stack Technical Assessment  
**Repository:** https://github.com/yashikapanda/CareerTracker  
**Status:** Developed and tested manually; deployment planned after submission.

---

## 1. Project Overview

CareerTrack is a job application tracking system developed using the MERN stack (MongoDB, Express.js, React.js, and Node.js).

The application allows users to maintain job application records, monitor their application progress, search and filter opportunities, and view useful statistics through a dashboard.

The main objective is to simplify job application management by providing a single platform to track the complete application process.

## 2. Key Features

### Dashboard
- Overview of total job applications.
- Application status statistics.
- Interview and offer-related metrics.
- Job application breakdown.
- Recent application activity.
- Quick access to application management.

### Application Management
- Create new job application records.
- View application details.
- Update existing applications.
- Delete applications.
- Track application status.

### Search and Filtering
- Search applications.
- Filter by application status.
- Filter by job type.
- Sort application records.
- Debounced search functionality.

### Additional Features
- Responsive user interface.
- Form validation.
- Toast notifications.
- Loading and error states.
- CSV export functionality.
- Dashboard statistics.
- MongoDB data persistence.

## 3. Technology Stack

| Layer | Technologies |
|---|---|
| Frontend | React.js, Vite, JavaScript |
| Routing | React Router |
| Styling | CSS3 |
| API Communication | Axios |
| Charts | Recharts |
| Icons | Lucide React |
| Backend | Node.js, Express.js |
| Database | MongoDB |
| ODM | Mongoose |
| Security | Helmet, CORS |
| Development | VS Code, Git, GitHub |
| AI Development Tools | Google Antigravity, Code0 VS Code Extension |

## 4. Application Screenshots

### Dashboard

The dashboard provides an overview of job applications and their current progress.

![CareerTrack Dashboard](docs/screenshots/dashboard.png)

### Add Application Form

The application form allows users to enter and save details about a job opportunity.

![Add Application Form](docs/screenshots/add-application.png)

## 5. Project Architecture

The project follows a frontend-backend architecture.

```text
CareerTracker/
│
├── client/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── hooks/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── styles/
│   │   ├── tests/
│   │   ├── utils/
│   │   ├── App.jsx
│   │   └── main.jsx
│   └── package.json
│
├── server/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── tests/
│   ├── utils/
│   ├── app.js
│   ├── server.js
│   └── package.json
│
├── docs/
│   └── screenshots/
│       ├── dashboard.png
│       └── add-application.png
│
├── CODE0_ACTIVITY_LOG.md
├── .gitignore
└── README.md
```

### Frontend

The React frontend handles the user interface, navigation, forms, dashboard, search, filtering, and communication with the backend.

### Backend

The Express.js backend provides REST API endpoints, handles requests, validates incoming data, and communicates with MongoDB through Mongoose.

### Database

MongoDB stores job application records. Mongoose defines the application schema and manages database operations.

## 6. How the Application Works

The application follows this general request flow:

```text
User
  |
  v
React Frontend
  |
  v
Axios API Request
  |
  v
Express.js Backend
  |
  v
Routes and Middleware
  |
  v
Controllers
  |
  v
Mongoose Models
  |
  v
MongoDB Database
  |
  v
JSON Response
  |
  v
React UI Update
```

For example, when a user adds a job application:

1. The user fills in the application form.
2. The frontend validates the entered information.
3. Axios sends a POST request to the backend.
4. Express processes the request.
5. Mongoose saves the record in MongoDB.
6. The backend returns a response.
7. The frontend updates the interface and displays a notification.

## 7. API Endpoints

Base URL: `http://localhost:5000`

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/health` | Check API health |
| GET | `/api/applications` | Retrieve applications |
| GET | `/api/applications/stats` | Retrieve dashboard statistics |
| GET | `/api/applications/:id` | Retrieve a specific application |
| POST | `/api/applications` | Create an application |
| PUT | `/api/applications/:id` | Update an application |
| DELETE | `/api/applications/:id` | Delete an application |

The application also supports query parameters for searching, filtering, and sorting application records.

## 8. Installation and Setup

### Prerequisites

- Node.js and npm
- MongoDB Atlas account or local MongoDB installation
- Git

### Step 1: Clone the repository

```bash
git clone https://github.com/yashikapanda/CareerTracker.git
cd CareerTracker
```

### Step 2: Install backend dependencies

```bash
cd server
npm install
```

### Step 3: Configure backend environment variables

Create a `.env` file inside the `server` directory.

Example:

```env
PORT=5000
NODE_ENV=development
MONGODB_URI=your_mongodb_connection_string
CLIENT_URL=http://localhost:5173
```

Replace the database connection string with your own MongoDB connection string. Never upload your actual `.env` file or database password to GitHub.

### Step 4: Start the backend

From the `server` directory:

```bash
npm run dev
```

The backend should run at:

`http://localhost:5000`

### Step 5: Install frontend dependencies

Open another terminal:

```bash
cd client
npm install
```

### Step 6: Start the frontend

From the `client` directory:

```bash
npm run dev
```

Open the local URL displayed by Vite, usually:

`http://localhost:5173`

Keep both frontend and backend terminals running while using the application.

## 9. Testing and Verification

The following application operations were manually verified:

- Creating a job application.
- Viewing saved application records.
- Updating an application.
- Deleting an application.
- Refreshing the application and checking data persistence.
- Checking form validation.
- Searching and filtering applications.
- Checking dashboard statistics after adding and deleting records.

**Automated tests:** Not executed yet. The test commands and automated test results have therefore not been reported as passed.

## 10. AI-Assisted Development — Code0

Code0, the VS Code AI coding extension, was used to analyze the existing CareerTrack project architecture.

The completed architecture analysis is documented in three related parts:

### Activity 1 — Frontend and Backend Architecture Analysis

**Objective:** Understand the overall project structure and responsibilities of the frontend and backend.

**Areas analyzed:**
- React and Vite frontend structure.
- Express and Node.js backend structure.
- Main application entry points.
- Components, pages, services, controllers, and routes.
- Communication between frontend and backend.

**Outcome:** Obtained a structured understanding of the project architecture and the responsibilities of its main folders and files.

### Activity 2 — REST API and Request Flow Analysis

**Objective:** Understand how frontend requests are handled by the backend.

**Areas analyzed:**
- Available REST API endpoints.
- HTTP methods and their purposes.
- Axios-based API communication.
- Express route handling.
- Middleware and controller responsibilities.
- Request and response flow.

**Outcome:** Understood how the application performs CRUD operations through REST APIs and how frontend requests reach the database.

### Activity 3 — Database and Application Workflow Analysis

**Objective:** Understand how application data is structured, stored, and retrieved.

**Areas analyzed:**
- MongoDB database integration.
- Mongoose application model and schema.
- Data validation.
- Application creation and update workflow.
- Data retrieval and deletion.
- Dashboard statistics and database interaction.

**Outcome:** Gained an understanding of how application records are stored and managed and how database operations support the dashboard.

### AI Development Experience

Using AI-assisted development tools helped in understanding the existing codebase, identifying the responsibilities of different modules, and examining how the frontend, backend, and database interact.

The architecture analysis also helped improve my understanding of the complete MERN application workflow.

## 11. Current Limitations and Future Improvements

Possible improvements for future versions include:

- User authentication and authorization.
- Pagination for large application lists.
- More advanced dashboard analytics.
- Application status history.
- Additional automated test coverage.
- Deployment to a cloud hosting platform.

## 12. Current Project Status

| Item | Status |
|---|---|
| MERN application development | Completed |
| MongoDB connection | Configured |
| CRUD functionality | Manually verified |
| Search and filtering | Manually verified |
| Dashboard | Manually verified |
| Automated test execution | Not performed |
| GitHub repository | Public |
| Deployment | Planned after assessment submission |

## 13. Author

**Developed by:** Yashika Panda

**GitHub:** https://github.com/yashikapanda

---

*CareerTrack — Simplifying Job Application Management.*