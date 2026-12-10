# Omkar Tekale – Portfolio (Phase 1–2: public frontend)
Author - Omkar Tekale 
Next.js 14 + TypeScript + Tailwind CSS. Build tested with `npm run build`.

## Run locally
    npm install
    npm run dev      # http://localhost:3000
    npm run build    # production build

## Deploy to Vercel
1. Upload this folder to a new GitHub repository (do not upload node_modules or .next).
2. vercel.com -> Add New Project -> import the repository -> Deploy.
3. Optional: set NEXT_PUBLIC_SITE_URL to your final site address.

## Edit content
All text lives in `lib/data.ts` (skills, services, education, experience, projects).
Replace the sample projects with real ones only.

## Status
Done: all public sections, dark/light theme, responsive layout, SEO metadata, robots, sitemap, 404.
Not yet built (later phases): contact form storage, reviews, analytics, admin login/dashboard.
The contact form currently opens the visitor's email app. Nothing is stored yet.
