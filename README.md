# A11yScope – Website Accessibility Audit Platform

## Project Overview

A11yScope is a full-stack accessibility audit platform developed as part of the RabTech Academy ambassadorship programme.

The project documents accessibility issues identified during an audit of the Joint Admissions and Matriculation Board (JAMB) website and presents the findings through an interactive dashboard.

The platform helps users review accessibility issues, understand their impact and identify recommended improvements.

## Technology Stack

**Frontend**
- Next.js
- React
- TypeScript
- Tailwind CSS

**Backend**
- Node.js
- Express.js

**Database**
- MongoDB
- Mongoose

## Project Architecture

The project uses a monorepo structure, meaning the frontend and backend applications are maintained in one repository.

```text
rabtech-accessibility-audit/
│
├── client/                 # Next.js frontend
│   └── src/
│       └── app/            # Dashboard and application pages
│
├── server/                 # Express backend
│   └── src/
│       ├── config/         # Database connection
│       ├── data/           # Audit finding data
│       ├── models/         # MongoDB data models
│       ├── seed.js         # Database seeding script
│       └── server.js       # API server
│
├── docs/                   # Audit documentation and evidence
├── tests/                  # Test directory
├── package.json            # Root workspace configuration
└── README.md
```

## Application Responsibilities

### Frontend – Client

The frontend is responsible for:
- Displaying accessibility audit findings.
- Showing finding severity and relevant information.
- Allowing users to search and filter findings.
- Communicating with the backend API.

### Backend – Server

The backend is responsible for:
- Providing REST API endpoints.
- Retrieving accessibility findings from MongoDB.
- Managing database communication through Mongoose.
- Returning findings to the frontend.

### Database – MongoDB

MongoDB stores the accessibility audit findings. Each finding contains information such as its ID, title, affected component, evidence, severity, WCAG reference and status.

## First Vertical Feature Slice

The first feature slice connects the database, backend and frontend to display accessibility findings.

1. Audit findings are stored in MongoDB.
2. The Express backend retrieves the findings using Mongoose.
3. The backend exposes the findings through an API endpoint.
4. The Next.js frontend requests the data.
5. The dashboard displays the findings and allows users to search and filter them.

**API endpoint:**

`GET /api/audits/jamb/findings`

## Local Development Setup

### Prerequisites

- Node.js
- npm
- MongoDB Atlas account or accessible MongoDB database
- Git

### Installation

Clone the repository:

```bash
git clone https://github.com/Shubzi/a11yscope.git
cd a11yscope
```

Install dependencies:

```bash
npm install
```

### Environment Configuration

Create a `.env` file inside the `server` directory.

Add your database configuration:

```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
```

Do not commit your `.env` file or share your database credentials publicly.

### Running the Application

Start the backend in one terminal:

```bash
npm run dev:server
```

Start the frontend in another terminal:

```bash
npm run dev
```

Open the frontend at:

`http://localhost:3000`

The backend runs at:

`http://localhost:5000`

## Accessibility Audit

The JAMB website was evaluated using Google Lighthouse and manual keyboard navigation.

The audit identified five areas requiring attention:

- Buttons without accessible names.
- Insufficient colour contrast.
- Touch targets with insufficient size or spacing.
- A heading hierarchy warning.
- A keyboard focus order concern requiring further verification.

The detailed findings, evidence and recommended improvements are documented in:

`docs/accessibility-audit-report.md`

## Project Status

The initial full-stack application structure has been created. The backend connects to MongoDB, the API retrieves stored audit findings, and the frontend displays them through an interactive dashboard.

## Repository

GitHub: https://github.com/Shubzi/a11yscope