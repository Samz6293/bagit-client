# Bagit: handoff for Claude Code

Bootcamp Assignment 10 (category 0014), a Smart Waste Collection & Recycling Platform. Brand name: **Bagit**.
**Deadline: 23 Dec 2026. 60 marks.**

You are the senior developer. dh1 reviews every piece and runs all git commands himself. The design is in FigCraft (`Bagit.figcraft`). When the FigCraft tools are connected and the file is open in the app, read it directly for wording, layout and sizes, and never edit it. Otherwise ask dh1 to paste images.

## 1. Which source wins

1. What dh1 says in chat
2. `docs/DESIGN.md`: colours, sizes, spacing, page specs
3. This file: structure, workflow, decisions
4. `docs/requirements.md`: features, routes, business rules
5. Pasted images: layout and wording. Take colours and sizes from `docs/DESIGN.md`, never by eye.
6. The `dh1-code-style` skill: how to write and explain code. If you can't load it, tell dh1 before writing code.

Section 3 of this file replaces the folder layout in the skill. Everything else in the skill still applies.

If `docs/requirements.md` is missing, ask for it. Don't guess requirements.

## 2. Where things stand (22 Dec 2026)

| Part | State |
|---|---|
| Brand | Approved |
| Public pages, auth pages, error pages, legal pages, AI chat | Designed: desktop, tablet, mobile, light and dark |
| Three dashboards | Designed in FigCraft, page "Dashboards". In `docs/DESIGN.md` so far: shared dashboard parts, the Profile pages, the operator popups, the Admin list parts and Areas |
| Frontend folder structure | Approved |
| Server folder structure | Approved |
| Client code | Theme, Navbar, Footer and home page built. Home reads categories from the server. Categories and Services pages built. About, Privacy and Terms built. Auth done and merged: Register, Login, JWT, roles, `proxy.ts`, 401 and 403 pages. Dashboard layout (sidebar, top bar, three overviews with only a heading), Profile pages for all three roles and the 404 page merged. On `feature/admin-areas`: `/admin/areas` with its list, add, edit and delete popups, and the shared Admin list parts (`ActiveTag`, `ListMessage`, `ListSkeleton`, `DashboardSelect`, `Popup`) |
| Server code | Base, `GET /categories` (active only) and the seed script work on dh1's MongoDB. On `feature/admin-areas`: `/areas` routes (active list for everyone; list, add, edit, delete for the Admin), the first to use `verifyToken` and `verifyRole` |

Build order: theme setup → Navbar → Footer → home sections → other public pages → auth → dashboards → polish → README.

## 3. Structure

Two repos: `ph-assignment-10-client` and `ph-assignment-10-server`.

```
app/
  (public)/       navbar + footer layout: home, about, services, waste-categories, privacy, terms
  (auth)/         login, register
  (dashboard)/    one sidebar layout shared by all three roles
    dashboard/    customer: overview, request-pickup, requests, requests/[id], payments, profile
    operator/     dashboard, requests, requests/[id], recycling, profile
    admin/        dashboard, requests, categories, operators, areas, centers, profile
  api/auth/[...all]/route.ts    Better Auth
  unauthorized/   not logged in
  access-denied/  wrong role
  layout.tsx  globals.css  error.tsx  not-found.tsx
components/
  ui/             shadcn only
  navbar/  footer/  home/  auth/  chat/
  dashboard/      sidebar, stat cards, charts
  requests/       table, status badge, timeline
  shared/         used in several areas
lib/
  api/            one file per subject: requests.ts, categories.ts, payments.ts...
  auth.ts  auth-client.ts  navlinks.ts
  status.ts       label + colour for every status, the only place statuses are written
types/            one file per subject: request.ts, user.ts, category.ts...
proxy.ts          redirects by login and role
```

- `page.tsx` files stay thin: fetch, then arrange components.
- Create a folder only when its feature is built.
- `proxy.ts` only redirects. The real role check is on the server.

Server: `index.js`, `database/`, `models/`, `routes/`, `controllers/`, `middleware/` (`verifyToken`, `verifyRole`).

## 4. Design values

Moved to `docs/DESIGN.md`: colours, type, spacing, shared parts and every page spec. Read it before building any UI.

## 5. How a request moves

```
REQUESTED → APPROVED → SCHEDULED → COLLECTED → AWAITING_PAYMENT → PAID → COMPLETED
```

| Step | Who | What | Status after |
|---|---|---|---|
| 1 | Customer | Picks waste, place and day | `REQUESTED` |
| 2 | Admin | Checks it, assigns an Operator | `APPROVED` |
| 3 | Operator | Sets date and time | `SCHEDULED` |
| 4 | Operator | Collects, records real weight | `COLLECTED` |
| 5 | Operator | Confirms; the server works out weight × price per kg | `AWAITING_PAYMENT` |
| 6 | Customer | Pays online | `PAID` |
| 7 | Operator | Records recyclable and non-recyclable weight | `COMPLETED` |

- `REJECTED`: the Admin says no, with a reason, before collection.
- `CANCELLED`: possible while `REQUESTED`, `APPROVED` or `SCHEDULED`, never after collection.
- **Payment status is a separate field:** `UNPAID`, `PENDING`, `PAID`, `FAILED`. Never mix it with request status.
- A failed payment leaves the request at `AWAITING_PAYMENT`, and the customer can retry. Nobody is charged twice.
- Payment counts only after the server verifies it with the gateway, never from the success page.
- Registering always creates a Customer. Only the Admin creates Operators.

Tag colours are in `docs/DESIGN.md`, section 4 (Tags). The statuses without a colour there are still open; ask before choosing.

## 6. Decisions

Made:
- The Admin adds and manages recycling centers. The brief doesn't say who does.
- Both light and dark themes.
- **Category pictures:** every card shows the Admin's uploaded image, on a `picture` area that stays light in both themes (18 Dec 2026).
- **One source for categories:** every list of categories, including the footer's "We take", comes from `getActiveCategories()`. Never write category names by hand (18 Dec 2026).
- **Two extra category fields:** `becomes` and `impact`, both optional, shown in "Why recycling matters". The Admin category form needs an input for each; a category missing either is left out of that section (18 Dec 2026).
- **Categories with no data:** `getActiveCategories()` returns `null` when the server can't answer and `[]` when nothing is active. "What we take" on the home page shows a different line of text for each, the Categories and Services pages show the designed card (`CategoryMessage`), each with its own words, and Services also hides its banner; the calculator, "Why recycling matters" and the footer's "We take" hide (19 Dec 2026).
- **Description and examples:** the home cards show `examples` as their short description; the Categories page shows `description`, then `examples`. A description says what kind of waste it is, never a list of items (19 Dec 2026).
- **Seeded categories are temporary:** `npm run seed` in the server fills them in until `/admin/categories` works. Keep `public/categories/` until the Admin has uploaded real images; uploaded images also need their host added to `next.config.ts` (19 Dec 2026).
- **Category prices:** Plastic $0.50, Paper $0.40, Glass $0.20, Metal $0.90 per kg. The design's Categories page shows other prices for Glass and Metal; ignore those (18 Dec 2026).
- **Payment gateway:** Stripe (20 Dec 2026).
- **Database:** the server keeps the plain `mongodb` driver, not Mongoose, even though the brief lists Mongoose (20 Dec 2026).
- **Operators:** only the Admin creates them, with the "Add an operator" form, which always asks for a phone number. No way for a customer to apply or be turned into one (20 Dec 2026).
- **Profile pages:** every role has its own: `/dashboard/profile`, `/operator/profile`, `/admin/profile`. No change password, the brief doesn't ask for it (20 Dec 2026).
- **Toasts:** added with each feature, not at the end (20 Dec 2026).
- **Requests store `areaId` and `totalWeight`:** `areaId` is the area's `_id` as a string, `totalWeight` the kg the Operator weighed. The Admin's area counts and the delete check read them, so Request Pickup and weighing must save them under these names (22 Dec 2026).
- **Area names are unique,** ignoring capitals; the server refuses a second "Harbor" (22 Dec 2026).
- **Admin lists load in the browser** with `authHeader()`, and filter and sort there; after a save or delete they load again from the server (22 Dec 2026).

Open. Ask dh1 when you reach them:
- Colours for the remaining status tags.

## 7. Design updates

Moved to `docs/DESIGN.md`, section 6. When dh1 brings a design change, update that file, not this one.
