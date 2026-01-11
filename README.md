# 📅 College Events Portal


A simple **College Events Website** where students and organizers can submit upcoming college events for admin approval. Once reviewed and accepted, the approved events are stored and displayed from a Supabase database.

---

## 🚀 Features

- 📝 **Event Submission Form** — Users can submit event details.
- 🔍 **Admin Review Dashboard** — Admins can review, approve, or reject events.
- ✅ **Approved Events Listing** — Only admin-approved events are shown publicly.
- 💾 **Supabase Integration** — Events are stored in Supabase tables and served using Supabase APIs.
- 📦 **Deployed on Vercel** — Fast and scalable hosting with automatic deployments.

---

## 🧠 How It Works

1. **User Submits Event**  
   Users enter event info using the front-end form.

2. **Admin Reviews Submissions**  
   Admin sees `pending` events and approves/rejects them.

3. **Approved Events Are Saved**  
   Once accepted, events are updated to `approved` status in Supabase and shown publicly.

4. **Displayed to All Users**  
   Only events with `status = 'approved'` are fetched and displayed on the homepage.

---

## 📁 Supabase Structure

✔️ **Table:** `events` (public schema)  
This table stores all event submissions including `pending`, `approved`, and `rejected` events — filtered based on `status` in your queries.

Example fields:

| Column        | Type      | Description |
|---------------|-----------|-------------|
| id            | uuid/int  | Primary key |
| title         | text      | Event title |
| description   | text      | Event description |
| date          | date      | Event date |
| status        | text      | "pending", "approved", "rejected" |
| created_at    | timestamp | Submission time |

---

## 🛠️ Tech Stack

- **Frontend:** React / Next.js (or your chosen framework)
- **Database:** Supabase (PostgreSQL)
- **Hosting:** Vercel

---
