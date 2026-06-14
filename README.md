# Hotel Amira Hammamet Website

A luxury hotel website built with Next.js 15, Clerk, and Supabase.

## Authentication & Database Setup

### Clerk Configuration
1. In your Clerk Dashboard, go to **JWT Templates**.
2. Create a new template named `supabase`.
3. Set the signing algorithm to **RS256** (default).
4. This template allows Clerk to provide a JWT that Supabase can verify, enabling Row Level Security (RLS).

## Tech Stack
- **Framework:** Next.js 15 (App Router)
- **Styling:** Tailwind CSS, Framer Motion
- **Authentication:** Clerk
- **Database:** Supabase

## Getting Started

### Environment Variables

Create a `.env.local` file in the root directory and add the following:

```env
# Clerk
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=your_clerk_publishable_key
CLERK_SECRET_KEY=your_clerk_secret_key

# Supabase
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
```

### Database Schema

You will need a `bookings` table in your Supabase database with the following schema:

```sql
create table bookings (
  id uuid default gen_random_uuid() primary key,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  user_id text not null,
  user_email text not null,
  check_in date not null,
  check_out date not null,
  room_type text not null,
  guests integer not null,
  special_requests text,
  status text default 'pending'::text
);

-- Enable RLS
alter table bookings enable row level security;

-- Create policies (Adjust as needed)
create policy "Users can insert their own bookings"
on bookings for insert
with check (auth.uid()::text = user_id);

create policy "Users can view their own bookings"
on bookings for select
using (auth.uid()::text = user_id);
```

### Installation

```bash
npm install
npm run dev
```
