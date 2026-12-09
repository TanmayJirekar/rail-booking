# Railbook – simple rail booking on Vercel

Static frontend (`public/`) + serverless API (`api/`). No build step.

## Endpoints
| Method | Path | Purpose |
|---|---|---|
| GET | /api/stations | List stations |
| GET | /api/trains?from=NK&to=CSMT&date=YYYY-MM-DD | Search trains + availability |
| POST | /api/book | Book `{trainId, date, cls, passengers:[{name,age}]}` |
| GET | /api/booking?pnr=... | Look up a booking |
| DELETE | /api/booking?pnr=... | Cancel a booking |

## Deploy
1. Push this folder to GitHub, then import it at vercel.com/new (Framework: "Other"), or
2. `npm i -g vercel && vercel` inside this folder.

## Local dev
`vercel dev`

## Before going to production
Bookings are held in memory, which Vercel may reset between requests. Replace
`bookings` / `booked` in `lib/data.js` with Vercel KV (Upstash Redis) or Postgres,
and add auth + payments.
