# Log Viewer Tool

A full-stack log viewer application that allows users to search, filter, and view log entries with a clean UI.

## 📌 Features

- **Search logs** by message and resource ID.
- **Filter by log levels** (`error`, `warn`, `info`, `debug`).
- **Filter by date range** using start and end timestamps.
- **Responsive UI** for desktop and mobile.
- **Backend API** with query-based filtering.
- Built with **React** (frontend) and **Node.js + Express** (backend).

---

## 🛠 Tech Stack

**Frontend**
- React + TypeScript
- Axios (API calls)
- react-datepicker
- Custom CSS

**Backend**
- Node.js
- Express.js
- CORS
- Nodemon (development)
- Mock in-memory log data (`getLogs`)

---

## 📂 Folder Structure

log-tool/
│
├── backend/
│ ├── src/
│ │ ├── index.js # Server entry point
│ │ ├── routes/
│ │ │ └── logs.js # Logs API routes
│ │ ├── services/
│ │ │ └── logsService.js # getLogs function
│ ├── package.json
│
├── frontend/
│ ├── src/
│ │ ├── components/
│ │ │ ├── FilterBar.tsx
│ │ │ ├── LogItem.tsx
│ │ │ ├── LogList.tsx
│ │ ├── hooks/
│ │ │ └── useLogs.ts
│ │ ├── pages/
│ │ │ └── LogViewer.tsx
│ │ ├── services/
│ │ │ └── api.ts
│ │ ├── App.tsx
│ │ ├── index.css
│ ├── package.json
│
└── README.md

