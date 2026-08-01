# Tuition Finder BD

A production-ready tuition marketplace for Bangladesh, built with React + TypeScript + Vite,
Tailwind CSS, and Supabase. Teachers/guardians post tuition openings; students browse and
contact them directly on call or WhatsApp. No middleman, no in-app payments.

## Tech Stack
- React 18 + TypeScript + Vite
- Tailwind CSS (custom design system — see `tailwind.config.js`)
- Supabase (Postgres database, Auth, Storage, Row Level Security)
- React Router v6
- react-hot-toast for notifications
- lucide-react for icons

## 1. Prerequisites
- Node.js 18+
- A free Supabase project → https://supabase.com/dashboard

## 2. Set up Supabase
1. Create a new Supabase project.
2. Open **SQL Editor** in the Supabase dashboard, paste the contents of
   `supabase/schema.sql`, and run it. This creates:
   - `profiles` and `tuitions` tables
   - Indexes for search/filtering
   - Row Level Security (RLS) policies for both tables
   - A public `avatars` storage bucket with per-user upload policies
3. Go to **Project Settings → API** and copy your **Project URL** and **anon public key**.
4. In **Authentication → URL Configuration**, set your site URL (e.g. `http://localhost:5173`
   during development) and add it as a Redirect URL so password-reset emails work.
5. (Optional) In **Authentication → Providers**, you can leave "Confirm email" on for
   production or turn it off for faster local testing.

## 3. Configure the app
```bash
cp .env.example .env
```
Fill in the two values from step 2.4:
```
VITE_SUPABASE_URL=https://your-project-ref.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key-here
```

## 4. Install & run
```bash
npm install
npm run dev
```
The app runs at `http://localhost:5173`.

## 5. Make yourself an admin
Sign up for an account in the running app first, then in the Supabase SQL Editor run:
```sql
update public.profiles set role = 'admin' where id = '<your-user-uuid>';
```
You can find your user's UUID under **Authentication → Users** in the Supabase dashboard.
Once set, log out and back in — the "Admin" link will appear in the navbar and `/admin`
becomes accessible.

## 6. Build for production
```bash
npm run build
npm run preview
```
Deploy the `dist/` folder to any static host (Vercel, Netlify, Cloudflare Pages, etc.) and
set the same two environment variables there.

## Project Structure
```
src/
  components/
    layout/       Navbar, Footer, ProtectedRoute, AdminRoute
    tuition/      TuitionCard, TuitionForm, SearchBar
    ui/           Button, Input/Select/Textarea, LoadingSpinner, EmptyState, ConfirmDialog
  contexts/        AuthContext (Supabase auth + profile), ThemeContext (dark/light mode)
  hooks/           useTuitions, useMyTuitions, and tuition CRUD helpers
  lib/             supabase.ts — Supabase client
  pages/           One file per route (Home, Login, Signup, BrowseTuition, TuitionDetails,
                   CreateTuition, EditTuition, MyPosts, Profile, AdminDashboard, NotFound…)
  types/           Database + app-level TypeScript types
  utils/           constants.ts (districts/subjects/classes), helpers.ts (formatting, WhatsApp links)
supabase/
  schema.sql       Full schema + RLS policies + storage bucket setup
```

## Features implemented
- **Auth**: sign up, login, logout, forgot password (email link), reset password, protected routes
- **Profile**: full name, phone, district, area, profile photo (Supabase Storage), editable anytime
- **Home**: hero + live search bar, featured posts pulled from the database, stats, "why choose us",
  3-step how-it-works, testimonial, FAQ accordion, contact/CTA section
- **Browse Tuitions**: keyword + district + subject filters synced to the URL, empty/loading states
- **Tuition Details**: full info, click-to-call, and a WhatsApp deep link pre-filled with a message
- **Create / Edit Tuition**: one shared validated form component, writes to Supabase
- **My Posts**: list, edit, delete (with confirm dialog) — owner-only via RLS
- **Admin Panel**: view all users and posts, delete inappropriate posts or users
- **Dark / light mode** with persisted preference, fully responsive layout, toasts, skeleton loaders,
  empty states, 404 and error pages

## Notes & limitations
- **Admin "delete user"** removes the user's `profiles` row (and cascades to their tuition posts),
  which is enough to remove them from the marketplace. It does **not** delete their Supabase Auth
  account — permanently deleting an Auth user requires the `service_role` key, which must never be
  exposed in frontend code. To fully delete Auth users, add a Supabase Edge Function that uses
  `supabase.auth.admin.deleteUser()` with the service role key, and call that function from the
  Admin Panel instead.
- All arrangements (schedule, salary negotiation, payment) happen directly between the teacher and
  guardian over phone/WhatsApp — by design, this platform does not process payments or messaging.
