<div align="center">

<img src="docs/logo.png" width="72" height="72" alt="DSJourney logo" />

# DSJourney

**Know what to study next, and how close you are to internship-ready.**

A study tracker for phone and computer, made for people preparing for a Data Science internship.

[Open DSJourney](https://dsjourney.vercel.app) · [Contributing](CONTRIBUTING.md)

<br />

<img src="docs/screenshots/desktop-dashboard.png" alt="DSJourney dashboard: roadmap progress, hours this week, study streak, readiness and the recommended next topic" width="100%" />

</div>

<br />

<table>
  <tr>
    <td align="center" width="25%"><img src="docs/screenshots/phone-dashboard.png" alt="Dashboard on a phone" /><br /><sub><b>Your progress at a glance</b></sub></td>
    <td align="center" width="25%"><img src="docs/screenshots/phone-study-sessions.png" alt="Logging a study session" /><br /><sub><b>Log a session in seconds</b></sub></td>
    <td align="center" width="25%"><img src="docs/screenshots/phone-roadmap.png" alt="Roadmap topics with mastery levels" /><br /><sub><b>34 topics to master</b></sub></td>
    <td align="center" width="25%"><img src="docs/screenshots/phone-readiness.png" alt="Internship readiness score" /><br /><sub><b>How ready you are</b></sub></td>
  </tr>
</table>

<sub>Screenshots use made-up data. None of it is real.</sub>

## Why DSJourney

Most study trackers tell you what you already finished. DSJourney tells you what to do next. It takes your progress on 34 topics, the hours you log and the projects you build, and turns them into one readiness score, your biggest skill gaps, and the next topic to study.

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
    <td width="50%"><img src="docs/screenshots/desktop-roadmap.png" alt="Roadmap on a computer" /></td>
    <td width="50%"><img src="docs/screenshots/desktop-portfolio.png" alt="Portfolio on a computer" /></td>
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
npx drizzle-kit push          # creates the tables; needs DATABASE_URL in your shell
npm run dev                   # http://localhost:3000
```

Configuration comes from environment variables; see [.env.example](.env.example) for the names. No secret is stored in this repository.

## Checks on every pull request

- Lint (`npm run lint`)
- Type check (`npm run typecheck`)
- Production build (`npm run build`)

## Author

Built by **Raphael Edrian Tan** ([@Rapnunu](https://github.com/Rapnunu)).
