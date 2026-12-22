<div align="center">

<img src="docs/logo.png" width="84" alt="DSJourney logo" />

# DSJourney

**Know what to study next, and how close you are to internship-ready.**

A Data Science prep tracker that keeps your roadmap, study log and portfolio in one place.

[Open DSJourney](https://dsjourney.vercel.app) · [Contributing](CONTRIBUTING.md)

[![CI](https://github.com/Rapnunu/dsjourney/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/Rapnunu/dsjourney/actions/workflows/ci.yml)

<br />

<img src="docs/screenshots/desktop-dashboard.png" alt="DSJourney dashboard: roadmap progress, hours this week, study streak, readiness and the recommended next topic" width="100%" />

</div>

<br />

<table>
  <tr>
    <td align="center" width="25%"><img src="docs/screenshots/phone-dashboard.png" alt="Dashboard on a phone" /><br /><sub><b>Everything at a glance</b></sub></td>
    <td align="center" width="25%"><img src="docs/screenshots/phone-roadmap.png" alt="Roadmap on a phone" /><br /><sub><b>34 topics to master</b></sub></td>
    <td align="center" width="25%"><img src="docs/screenshots/phone-study-sessions.png" alt="Logging a study session on a phone" /><br /><sub><b>Log a session</b></sub></td>
    <td align="center" width="25%"><img src="docs/screenshots/phone-readiness.png" alt="Internship readiness score on a phone" /><br /><sub><b>See your readiness</b></sub></td>
  </tr>
</table>

<sub>Screenshots use made-up data. No real account is shown.</sub>

## Why DSJourney

Internship prep tends to scatter across spreadsheets, notes and half-finished study logs, which makes it hard to tell what to study next. DSJourney connects the pieces: update a topic or log a session once, and your progress, readiness and next step all follow from it.

## Features

| Feature | What it does |
|---|---|
| **Dashboard** | Roadmap progress, study streak, hours this week and readiness on one screen. |
| **Today** | Your recommended next topic, what is due for review, and a short plan for the day. |
| **Roadmap** | 34 topics across Python, SQL, Statistics, Machine Learning and Git, each marked not started, learning, practiced or mastered. |
| **Study sessions** | Log the topic, hours, difficulty and notes, then search and filter your history. |
| **Analytics** | Study hours by category, weekly activity, and the topics you find hardest. |
| **Readiness** | An internship readiness score, your biggest skill gaps, and a checklist. |
| **Portfolio** | Projects, the skills they demonstrate, and a recruiter's view of them. |
| **Your account** | Email or Google sign-in, light and dark themes, and account deletion. |

<table>
  <tr>
    <td width="50%"><img src="docs/screenshots/desktop-roadmap.png" alt="Roadmap with mastery levels for each topic" /></td>
    <td width="50%"><img src="docs/screenshots/desktop-readiness.png" alt="Readiness score, category breakdown and skill gaps" /></td>
  </tr>
  <tr>
    <td width="50%"><img src="docs/screenshots/desktop-study-sessions.png" alt="Study session form and history" /></td>
    <td width="50%"><img src="docs/screenshots/desktop-portfolio.png" alt="Portfolio projects and recruiter view" /></td>
  </tr>
</table>

### How readiness works

Each topic counts toward its category by mastery level:

| Not started | Learning | Practiced | Mastered |
|:---:|:---:|:---:|:---:|
| 0% | 33% | 66% | 100% |

```
category score = average of its topics
projects score = completed projects ÷ all projects
readiness      = average of the five categories and projects
```

## How it's built

- **App:** Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4, Radix UI, Motion and GSAP.
- **Data:** Neon PostgreSQL through Drizzle ORM. API routes check the signed-in user and only query that user's rows.
- **Sign-in:** Neon Auth, with email and password or Google.
- **Hosting:** Vercel.

```mermaid
flowchart LR
  R[Roadmap] --> D[Dashboard and Today]
  S[Study sessions] --> D
  S --> A[Analytics]
  R --> A
  R --> I[Readiness]
  P[Portfolio] --> I
  P --> D
```

```
src/
  app/          Pages and API routes
  components/   Shared UI: layout, landing page, sign-in, charts
  features/     Dashboard, Today, Roadmap, Sessions, Analytics, Readiness, Portfolio, Settings
  lib/          Sign-in, database, validation and rate limits
drizzle/        Database migrations
docs/           Logo and screenshots for this page
```

## Development

You need Node.js 20 or newer and a [Neon](https://neon.com) project with Neon Auth turned on.

```bash
git clone https://github.com/Rapnunu/dsjourney.git
cd dsjourney
npm install
cp .env.example .env.local    # then fill in your Neon values
npm run dev                   # http://localhost:3000
```

| Variable | Required | Purpose |
|---|:---:|---|
| `DATABASE_URL` | Yes | Neon PostgreSQL connection string |
| `NEON_AUTH_BASE_URL` | Yes | Neon Auth URL |
| `NEON_AUTH_COOKIE_SECRET` | Yes | Signs the session cookie |
| `NEXT_PUBLIC_SITE_URL` | No | Public address, used for links and search engines |
| `NEXT_PUBLIC_SUPPORT_EMAIL` | No | Shown on the contact and legal pages |

Create the tables with `npx drizzle-kit push`, with `DATABASE_URL` set in your shell. No secret is stored in this repository.

```bash
npm run lint
npm run typecheck
npm run build
```

The same three checks run on every pull request and every push to `main`.

## Author

Built by **Raphael Edrian Tan** ([@Rapnunu](https://github.com/Rapnunu)).
