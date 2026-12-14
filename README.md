# Developer Portfolio

A clean, responsive **Split-Sidebar + Bento Grid** portfolio built with **React, Vite, and Tailwind CSS**, designed for **Vercel** deployment.

## How to Edit Your Details

All content lives in one file: **`src/data/portfolio.js`**

Update:
- `profile` — Name, initials, role, tagline, about text, email, and resume link
- `socials` — GitHub and LinkedIn URLs
- `projects` — Add, reorder, or update projects (set `featured: true` for a wide 2-column Bento showcase card)
- `skills` & `timeline` — Tech stack groups and background entries

## Run Locally

```bash
npm install
npm run dev
```

## Deploy to Vercel

1. Push this folder to a GitHub repository.
2. Go to [vercel.com](https://vercel.com) → **Add New Project** → import the repository.
3. Click **Deploy** (Vite and `vercel.json` are detected automatically).
