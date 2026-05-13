# Ivee Core Signal Assessment

Full-stack Laravel + React smart logic form system for `iveecore.com`.

## Stack

- Laravel 12
- PHP 8.2+
- React 19 + TypeScript
- Vite
- Tailwind CSS v4
- MySQL-ready migrations and models
- Axios-based frontend API integration

## What’s Included

- `/signal` multi-step smart assessment with dynamic question paths
- `/apply` hiring application form for candidates
- `/thanks` result page with score, rank, progress bars, and CTA routing
- `/admin/signal-submissions` lightweight listing page for signal submissions
- `/admin/hiring-applications` lightweight listing page for hiring applications
- Laravel API endpoints for submissions, options, and admin listing data
- Scoring service, lead routing service, and WhatsApp link service
- MySQL-ready migrations for `signal_submissions` and `hiring_applications`

## API Endpoints

- `GET /api/signal/options`
- `POST /api/signal/submit`
- `POST /api/apply/submit`
- `GET /api/signal/submissions`
- `GET /api/hiring-applications`

## Local Setup

1. Install PHP and Node dependencies:

```bash
composer install
npm install
```

2. Create your environment file and app key:

```bash
copy .env.example .env
php artisan key:generate
```

3. Update `.env` with your MySQL connection and Ivee URLs:

- `DB_CONNECTION=mysql`
- `DB_HOST`
- `DB_PORT`
- `DB_DATABASE`
- `DB_USERNAME`
- `DB_PASSWORD`
- `IVEE_CALENDLY_RECRUITMENT_URL`
- `IVEE_CALENDLY_TALENT_URL`
- `IVEE_CALENDLY_PARTNERSHIP_URL`
- `IVEE_CALENDLY_STARTUP_URL`
- `IVEE_WHATSAPP_NUMBER`
- `FRONTEND_URL`

4. Run the migrations:

```bash
php artisan migrate
```

5. Start the dev servers:

```bash
php artisan serve
npm run dev
```

## Deployment Notes

- Shared hosting:
  - Build frontend assets with `npm run build`
  - Point the web root to Laravel `public/`
  - Configure MySQL and production `.env`
  - Run `php artisan migrate --force`

- Vercel:
  - Best used for frontend-only deployments; this project is optimized to deploy as a full Laravel app on a VPS, shared host, Laravel Forge, Ploi, or similar PHP hosting
  - If splitting later, move the React app to its own frontend deployment and keep Laravel as an API backend

## Security TODO

The admin listing pages and their API endpoints are intentionally left unauthenticated for speed today. Secure them with auth and authorization before any production launch.
