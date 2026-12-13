# AI-Powered Recruitment Analytics & Fraud Detection System

Interactive BCA mini-project prototype built with React, Vite, Tailwind CSS,
Lucide icons, and browser persistence. It follows the project scope of
recruitment data preparation, quality validation, suspicious-application
detection, KPI/funnel analysis, recruiter reporting, and candidate workflows.

## Features

### Candidate workflow

- Candidate registration with name, email, phone, location, education, skills,
	experience, password, and optional PDF/DOC/DOCX resume upload.
- Client-side validation and success/error feedback.
- Editable candidate profile and resume replacement.
- Resume metadata preview and profile readiness indicator.
- Job search, department filtering, job cards, and one-click applications.
- Application history with status timeline.
- Logout and session restoration after refresh.

### Recruiter/admin workflow

- Recruiter login and dashboard with overview, candidate analytics, review
	queue, funnel reporting, and methodology sections.
- Talent Pool section for candidates registered through the UI.
- Candidate search across name, email, education, and skills.
- Resume-attached filter, application counts, and candidate profile modal.
- Existing analytics table filters for department, status, name/ID, and flagged
	records.

## Run locally

Requires Node.js 18 or newer.

```bash
npm install
npm run dev
```

Open the URL printed by Vite, normally `http://localhost:5173`.

## Verify and build

```bash
npm run build
```

The production output is generated in `dist/`.

## Demo flow

1. Select `candidate` on the login screen.
2. Choose `Create an account`.
3. Complete the registration form and optionally upload a resume.
4. Open `Find jobs`, filter roles, and apply.
5. Open `Applications` to view the status timeline.
6. Logout and select `recruiter` to inspect the analytics dashboard.
7. Open `Talent Pool` to search the registered candidate record.

Any valid email and password with at least eight characters can be used in this
demo. This is intentionally a frontend prototype: authentication, candidate
records, applications, and review choices are stored in the current browser's
`localStorage`, not in a production database or identity provider.

## Project truth boundaries

- **Dataset facts:** The recruiter analytics figures come from the included
	seeded synthetic application dataset and its status/flag fields.
- **System facts:** Candidate registrations, resumes, and applications created
	in the browser are stored locally and are visible to the recruiter view in
	that same browser profile.
- **Assumptions:** The supplied job listings and candidate workflow are demo
	fixtures used to demonstrate the end-to-end UI within a BCA project scope.
- **AI-generated recommendations:** The interface presents suspicious or
	potential duplicate records for review. An automated flag is never treated
	as proof that a candidate committed fraud.

## Technology

- React 18 and Vite
- Tailwind CSS and custom responsive CSS
- Lucide React icons
- JavaScript `localStorage` demo persistence
- Static synthetic recruitment dataset for analytics

## Archive contents

The project ZIP should contain source files and package metadata only. Generated
`node_modules/` and `dist/` folders are excluded because they can be recreated
with `npm install` and `npm run build`.
