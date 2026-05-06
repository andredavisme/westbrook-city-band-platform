# Westbrook City Band Platform

Community web platform for the Westbrook City Band, Westbrook, Maine.

**Built by:** Seun Oluwole — [207 Analytix](mailto:seunoluwole8@gmail.com)  
**Client:** André Davis — Westbrook City Band  
**Timeline:** 7 Weeks | **Budget:** $1,000 + $14,000 subsidy

## Tech Stack

| Layer | Tool |
|---|---|
| Frontend | HTML / CSS / JavaScript |
| Hosting | GitHub Pages |
| Database / Auth | Supabase (`hhyhulqngdkwsxhymmcd`) |
| Payments | PayPal SDK |
| Email | Resend |
| Analytics | Google Analytics 4 (TBD) |

## File Structure

```
westbrook-city-band-platform/
├── index.html
├── about.html
├── contact.html
├── media.html
├── events.html
├── donate.html
├── store.html
├── login.html
├── portal/
│   ├── dashboard.html
│   ├── schedule.html
│   └── documents.html
├── admin/
│   └── dashboard.html
├── training/
│   └── index.html
├── css/
│   └── styles.css
├── js/
│   ├── supabase.js
│   └── paypal.js
└── assets/
    ├── logo-placeholder.svg
    ├── band-placeholder.jpg   ← replace at handover
    └── merch-placeholder.jpg  ← replace at handover
```

## Setup Checklist

- [ ] Paste Supabase Anon Key into `js/supabase.js`
- [ ] Paste PayPal Client ID into `donate.html` and `store.html`
- [ ] Enable GitHub Pages: Settings > Pages > Deploy from `main`
- [ ] Seed Supabase tables (profiles, fundraising_goals)
- [ ] Replace placeholder assets with real WCB photos/logo

## Supabase Seed SQL

```sql
INSERT INTO profiles (full_name, email, role) VALUES
  ('André Davis', 'andre.davis.me@gmail.com', 'admin');

INSERT INTO fundraising_goals (goal_name, target_amount) VALUES
  ('Embroidered Windbreakers', NULL),
  ('R.B. Hall Event Hosting', 5000),
  ('Travel Stands', NULL);
```

## QA Checklist

1. Public pages load without auth
2. `/login.html` → admin/member redirect
3. Unauthenticated → redirect from `/portal/*`
4. PayPal test donation → Supabase record
5. Events fetch + display from Supabase
6. Contact form → email delivery
7. Mobile responsive (375px+)
8. Admin CRUD → public sync

---
*Status: Phase 1 scaffold complete. Ready to build.*
