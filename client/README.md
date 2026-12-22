# A11yScope – Frontend

This directory contains the frontend application for A11yScope, a website accessibility audit platform.

## Technology Stack

- Next.js
- React
- TypeScript
- Tailwind CSS

## Responsibilities

The frontend:
- Displays accessibility audit findings.
- Shows finding severity and WCAG references.
- Allows users to search and filter audit findings.
- Fetches audit data from the Express backend API.

## Getting Started

From the project root, install dependencies:

```bash
npm install
```

Start the frontend development server:

```bash
npm run dev
```

Open http://localhost:3000 in your browser.

## Backend Connection

The frontend retrieves audit findings from:

`http://localhost:5000/api/audits/jamb/findings`

Make sure the backend server and MongoDB connection are running before using the dashboard.