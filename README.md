# Bagit (client)

**Bag it. We’ll take it.** Bagit is a waste collection and recycling platform. Customers ask for a pickup online, Bagit sends an operator to weigh the waste, the customer pays the real price by card, and the operator sorts it and takes it to recycling centers.

This is the website, built with Next.js. The API lives in [bagit-server](https://github.com/Samz6293/bagit-server).

- **Live site:** https://bagit-smz.vercel.app/
- **Live API:** https://bagit-server-five.vercel.app/
- **Code:** [bagit-client](https://github.com/Samz6293/bagit-client) (this repo) and [bagit-server](https://github.com/Samz6293/bagit-server)

## What it does

**Public site:** home page with a price calculator, Our Services, Waste Categories (live prices from the database), About Us, Privacy Policy and Terms, light and dark themes.

**Ask Bagit:** an AI helper (Google Gemini, through the server) on every public and dashboard page. It answers questions about waste, recycling and how Bagit works, with the real categories and prices, and never makes up requests, payments or numbers.

**Customer dashboard:** overview with totals and a status chart, Request Pickup in three steps (waste and weight, photos, address, day and time), My Requests with search, filters and pages, Request Details with a progress timeline and cancel, payment by Stripe, Payments history, Profile.

**Operator dashboard:** overview with monthly kg and waste by type, My Jobs, each job's four steps (set the date, weigh it with a proof photo, confirm the price, sort it), Recycling, Profile.

**Admin dashboard:** overview built from MongoDB aggregations (waste by category, recycled or not, monthly waste and revenue, by area, by center, by status), Requests (approve and assign, reject, cancel), Categories and prices, Operators (add, edit, turn off, delete), Areas, Recycling Centers, Profile.

**Everywhere:** login with email or Google, three roles with their own pages, in-app notifications, toasts for every action, skeletons while data loads, 401, 403, 404 and 500 pages, an app loading screen, subtle animations, and layouts that work from 280px phones to desktops.

## Built with

- Next.js 16 (App Router, Cache Components), React 19, TypeScript
- Tailwind CSS 4 and shadcn/ui, lucide icons, Sonner toasts, next-themes
- Motion for animations
- Better Auth with the MongoDB adapter: email and Google login, roles, JWTs for the server
- imgbb for image uploads

## Run it on your computer

You need Node.js 20 or newer, a MongoDB database, and the [server](https://github.com/Samz6293/bagit-server) running.

```bash
npm install
```

Make a `.env.local` file:

| Variable | What it is |
|---|---|
| `NEXT_PUBLIC_SERVER_URL` | The server's address, such as `http://localhost:8080` |
| `BETTER_AUTH_URL` | This site's address, such as `http://localhost:3000` |
| `BETTER_AUTH_SECRET` | Any long random string |
| `MONGODB_URI` | The same database the server uses |
| `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET` | For "Continue with Google" (Google Cloud console) |
| `IMGBB_API_KEY` | For photo uploads (api.imgbb.com) |

Then:

```bash
npm run build
```

```bash
npx next start
```

Open http://localhost:3000. `npm run dev` also works, but is slower.

## Folders

- `app/(public)`: pages with the navbar and footer
- `app/(auth)`: Login and Register
- `app/(dashboard)`: every dashboard page, all three roles, one sidebar layout
- `components/<area>`: the parts of each area (`home`, `chat`, `requests`, `jobs`...); `components/ui` is shadcn's
- `lib/api`: one file of server calls per subject
- `types`: the shape of each kind of data
- `proxy.ts`: sends people to the right place by login and role (the real checks are on the server)
