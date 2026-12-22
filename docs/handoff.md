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

## 2. Where things stand (22 Dec 2026, late night)

Everything is in `main` in both repos and deployed on Vercel: every Customer, Operator and Admin page, Payments (Stripe), the Customer overview and the AI chat ("Ask Bagit"). Also on `main`, committed but not pushed (22 Dec 2026, late night): the 500 page, the app loading screen, subtle animations with Motion, and both READMEs. Left: `GEMINI_API_KEY` on the live server, the live links in the READMEs, and the demo logins (Admin, Operator, Customer) for the submission.

| Part | State |
|---|---|
| Brand | Approved |
| Public pages, auth pages, error pages, legal pages, AI chat | Designed: desktop, tablet, mobile, light and dark |
| Three dashboards | Designed in FigCraft, page "Dashboards". Every built dashboard page has its section in `docs/DESIGN.md`, Payments and the payment result page included |
| Frontend folder structure | Approved |
| Server folder structure | Approved |
| Client code | Theme, Navbar, Footer and home page built. Home reads categories from the server. Categories and Services pages built. About, Privacy and Terms built. Auth done and merged: Register, Login, JWT, roles, `proxy.ts`, 401 and 403 pages. Dashboard layout (sidebar, top bar, three overviews with only a heading), Profile pages for all three roles, the 404 page, `/admin/areas` with its popups and the shared Admin list parts (`ActiveTag`, `ListMessage`, `ListSkeleton`, `DashboardSelect`, `Popup`) merged. `/dashboard/request-pickup` with its three steps, summary card, photo upload and "It’s in the bag" popup (`components/requests/`) merged. `/dashboard/requests` with filters, page buttons (`ListPages`, shared) and the "No requests yet" card merged. Merged: `/dashboard/requests/[id]` built and checked in the browser: head with the button for each status, status and payment tags (`PaymentTag`, `paymentStatuses` in `lib/status.ts`), the Weight and price, Pickup, What got recycled and Progress cards, the rejected and cancelled cards, the cancel popup and its toasts (`cancelRequest()`), loading, not found and didn’t load. The Pay button waits for Payments. Merged (22 Dec 2026): `/admin/operators` with its list, details, add, edit and delete popups (`components/operators/`), `app/api/operators/route.ts` for adding one, and the login block for a turned-off operator in `lib/auth.ts`; `PhotoBox` moved to `components/shared/`. `/admin/requests` with filters, page buttons, the request popup for every status (`AdminRequestPopup`, `AdminRequestLines`), `RejectPopup`, and Cancel through the customer's `CancelPopup` (new `text` prop). Also `/admin/categories`, `/admin/centers`, the Admin overview (`/admin/dashboard`, number cards and charts in `components/dashboard/`) and the notification bell for every role (`NotificationBell` in the dashboard bar). All checked in the browser at 280–1280. Every Admin line on the FigCraft Requirements page is crossed out. Merged (22 Dec 2026): `/operator/dashboard` (number cards, month bars, Latest jobs, Waste by type), `/operator/requests` (My Jobs), `/operator/requests/[id]` (the four steps by status) and `/operator/recycling` (sorting form shared with step 4, `components/jobs/`), checked in the browser at 280–1280 in both themes as Shirin. Merged (22 Dec 2026): Payments: the Pay button on Request Details, `/dashboard/payments` with its details popup, `/dashboard/payments/result`, the back-from-Stripe toasts (`components/payments/`, `lib/api/payments.ts`), and the Smallest price line in the price cards; the Customer overview (`CustomerOverview`, `PayBanner`, `RecentRequests` in `components/dashboard/`); tested with Stripe test cards (paid, declined, cancelled, $0.50) at 280–1280 in both themes as Nusrat. Every list's filters take one column below 375 (`xs`) |
| Server code | Base, `GET /categories` (active only), the seed script, and the `/areas` routes (active list for everyone; list, add, edit, delete for the Admin, behind `verifyToken` and `verifyRole`) merged. `POST /requests` for customers merged. `GET /requests/mine` merged. Merged: `GET /requests/:id`, one of the customer's own requests (someone else's gets 404), and `PATCH /requests/:id/cancel`, allowed only while `REQUESTED`, `APPROVED` or `SCHEDULED`; it adds `CANCELLED` to `history`. Tested for every status. Merged (22 Dec 2026): `GET /operators` (each with job, completed and kg counts and their open jobs), `PATCH /operators/:id` (name, phone, photo; also copied onto their requests), `PATCH /operators/:id/active` (off also deletes their sessions), `DELETE /operators/:id` (only with no jobs; also deletes their account and sessions). `GET /requests/all`, `PATCH /requests/:id/assign` (REQUESTED becomes APPROVED; APPROVED and SCHEDULED only change operator; active operators only), `PATCH /requests/:id/reject` (REQUESTED only, reason up to 500 characters), and `PATCH /requests/:id/cancel` now also for the Admin (`verifyRole` takes several roles). `/categories/all` and add, edit, delete for the Admin; `/centers` (active, for Operators and the Admin) and the Admin's list, add, edit, delete; `GET /stats/admin` (one `$facet` aggregation, Challenge 3); `/notifications` (mine, read all, read one); `npm run make-admin -- email` for the first Admin. Merged (22 Dec 2026): `GET /requests/jobs` and `/requests/jobs/:id` (the operator's own; someone else's gets 404), `PATCH /requests/:id/schedule`, `/weigh`, `/confirm` and `/recycling`, and `GET /stats/operator`, in `controllers/jobs.js` and `controllers/stats.js`. `GET /stats/customer` (the Customer's own totals, status counts, five newest and the oldest one to pay). Merged (22 Dec 2026): `/payments` (checkout, cancel, mine, session result) and the signed Stripe webhook in `controllers/payments.js`, the `payments` collection, and the $0.50 smallest price on confirm. dh1's database has two test requests, both Nusrat's: BG-1001 (`AWAITING_PAYMENT`, Shirin's job, $8.60, never paid) and BG-1002 (`CANCELLED`), and no payments |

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

Tag colours are in `docs/DESIGN.md`, section 4 (Tags), and in code only in `lib/status.ts`.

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
- **List filters below 375** (22 Dec 2026): one column under the `xs` breakpoint (`grid-cols-1 xs:grid-cols-2`), so two selects side by side never shrink to one letter at 280. New lists copy this.
- **Admin lists load in the browser** with `authHeader()`, and filter and sort there; after a save or delete they load again from the server (22 Dec 2026).

- **Pickup requests** (22 Dec 2026): the server takes the prices from the categories, never from the form, and saves each item's name and price as they were then. It also saves the customer's name, email and phone from Better Auth's `user` collection, `estimatedFee`, `areaName`, and a `history` list (`{ status, at }`) that every status change adds to, for the timeline.
- **Request numbers** are `BG-` plus 1000 plus a count from the `counters` collection (`{ _id: "requests", count }`), raised with `findOneAndUpdate` and `$inc` so two requests never share one: BG-1001, BG-1002… (22 Dec 2026).
- **Pickup days and times:** tomorrow and the 13 days after it; five slots, 8 am to 6 pm, two hours each. The slots are written twice, in `lib/pickup.ts` and the server's `models/request.js`, so change both. The server allows one extra day at each end, because it runs on UTC and Bangladesh is 6 hours ahead (22 Dec 2026).
- **Testing:** in the browser, as test users that look real, made through Register; their emails and the one test password are in `.env.test-accounts`, which git ignores: Nusrat Jahan has requests, Tanvir Hasan has none, for empty lists. Test with `npm run build`, then `npx next start`, not `next dev`, which is too slow on this machine (22 Dec 2026).

- **Status tags:** all nine colours come from the FigCraft Parts page (22 Dec 2026).
- **Fields saved later, read by Request Details** (22 Dec 2026): `operator { id, name, phone }` (Admin, on approve), `rejectReason` (Admin), `pickupDate` and `timeSlot` overwritten by the Operator on schedule, `items[].actualWeight`, `finalFee` (server: weighed kg × each item's saved price), `operatorNote`, and `recycling { recycledWeight, centerName, notRecycledWeight, notRecycledReason }`. Listed in the server's `models/request.js`; the Admin and Operator features must save under these names.
- **Cancelling** (22 Dec 2026): the server checks the status and cancels in one `findOneAndUpdate`, so waste collected at the same moment is never cancelled. A status that can't be cancelled gets 409, with a message for the "It’s too late to cancel" toast: "is already cancelled", "was turned down", or "We’ve already collected". After a cancel, Request Details loads the request again from the server.
- **Dynamic routes with `cacheComponents`** (22 Dec 2026): a page never awaits `params`. It passes the promise to its client component, which reads it with `use(params)` inside the page's `<Suspense>`, with the page's skeleton as the fallback. Awaiting it in the page fails the build.
- **Adding operators** (22 Dec 2026): `app/api/operators/route.ts` in Next.js, not Express, because only Better Auth can make a login. It calls `auth.api.signUpEmail` without the Admin's headers, then sets `role: "operator"` and `isActive: true` on the user and deletes the session the sign-up made. Express handles the list, edit, on/off and delete on Better Auth's `user`, `session` and `account` collections.
- **Turned-off operators** (22 Dec 2026): `isActive: false` on the user. Login is refused in `lib/auth.ts`, and turning off deletes their sessions; a token they already have still works on Express for up to its 15 minutes. A missing `isActive` counts as active. Requests' approve list must offer only active operators.
- **Notifications** (22 Dec 2026): saved in the `notifications` collection (`userId`, `text`, `link`, `isRead`, `createdAt`) with `notify()` in the server's `models/notification.js`. Sent now: new request (every Admin), approved and new operator (customer and operator), rejected (customer), cancelled (customer when the Admin cancels, the operator if there was one). The Operator and Payments features must call `notify()` for scheduled, collected, ready to pay, paid and completed.
- **Recycling centers** (22 Dec 2026): `centers` collection (`name`, `address`, `isActive`). Requests point at one by `recycling.centerName`; renaming a center renames it on old requests. The Operator's recycling form reads `GET /centers` (active only).
- **First Admin** (22 Dec 2026): register on the website, then `npm run make-admin -- email` in the server. The Admin test login is in `.env.test-accounts`.
- **Chart colours** (22 Dec 2026): `chart-1` to `chart-5` in `globals.css`, from the FigCraft Chart parts; the design's dark green and yellow fall outside the dataviz validator's lightness band, but colour-blind and normal separation pass, and every ring has a legend with values.
- **Test operators** (22 Dec 2026): Shirin Akter and Rafiq Islam, both active, with the one test password; emails in `.env.test-accounts`, which now also has the Admin's login.
- **Testing two sites at once** (22 Dec 2026): cookies ignore the port, so a second copy on `localhost:3001` shares the login of `localhost:3000`. For a side copy, open it as `http://[::1]:3001` (127.0.0.1 doesn't reach WSL from the Windows browser) and start it with `BETTER_AUTH_URL` and the server's `CLIENT_URL` set to that address. Build it with `NEXT_PUBLIC_SERVER_URL` pointing at its own server, and run `npm run build` again afterwards.
- **Test data for later statuses** (22 Dec 2026): copies of BG-1001 marked `isTestOnly: true`, made by a script outside the repo and deleted after each test with `deleteMany({ isTestOnly: true })`. The local server runs on port 8080.

- **Operator steps** (22 Dec 2026): Save Date makes APPROVED into SCHEDULED; Save Weight makes SCHEDULED into COLLECTED and saves `items[].actualWeight`, `totalWeight`, `collectedDate`, `proofImage` and `operatorNote` (a COLLECTED job can be weighed again); Confirm Price makes COLLECTED into AWAITING_PAYMENT, and the server works out `finalFee` inside the same `findOneAndUpdate` (an update pipeline), so the price never comes from the browser. Each step checks the status in its filter, adds to `history`, and notifies the customer (scheduled, collected, ready to pay, completed). Payments still has to notify for paid.
- **Sorting is per kind** (22 Dec 2026): the design gives each kind its own recycled kg, not recycled kg, center and note, so they are saved as `items[].sorting { recycledWeight, notRecycledWeight, centerName, note, status }` (`PENDING` until the two weights add up to `actualWeight`, then `PROCESSED`). Save keeps it on a PAID job; Mark as Completed needs every kind to add up and a note for anything not recycled, then saves the summary `recycling { … }` that Request Details and the Admin already read (`centerName` is every center used, joined with "and", or ""), and makes it COMPLETED. The Admin's center totals, renames and the delete check now read `items[].sorting.centerName`.
- **Payments must set `PAID`** with `$push` onto `history` (`{ status: "PAID", at }`): the Operator's job page reads that date for "Nadia paid this on …", and Recycling lists only `PAID` jobs.

- **Payments (Stripe Checkout)** (22 Dec 2026): `POST /payments/checkout` makes a Checkout session from the request's saved `finalFee` (only the request id comes from the browser), first closing any session still open for that request, so two can never both be paid. Success goes to `/dashboard/payments/result?session_id=…`, Back to `/dashboard/requests/[id]?payment=cancelled`, which calls `POST /payments/cancel`. All server code is in `controllers/payments.js`.
- **Only Stripe decides** (22 Dec 2026): `settleSession()` is the one place a payment is marked. The signed webhook (`POST /payments/webhook`, raw body, before `express.json()`), the result page (`GET /payments/session/:id`), Back and `GET /requests/:id` (when `paymentStatus` is `PENDING`) all call it. It retrieves the session with the secret key, checks amount and request, locks the payment record, then one `findOneAndUpdate` filtered on `AWAITING_PAYMENT` sets `status` and `paymentStatus` to `PAID`, pushes history and notifies the customer and the operator. A second paid session for a paid request is refunded and saved as `REFUNDED`.
- **`payments` collection** (22 Dec 2026): one record per Checkout session: `requestId`, `requestNumber`, `customerId`, `amount`, `currency`, `description` ("12 kg of plastic and 13 kg of glass"), `stripeSessionId` (unique index), `stripePaymentIntentId` (the transaction id shown), `status` (`PENDING`, `PAID`, `FAILED` after a declined card, `CANCELLED` when left untried, `REFUNDED`), `method` ("Visa card"), `createdAt`, `paidAt`. Payments lists only `PAID` and `FAILED`. A failed or cancelled try leaves the request at `AWAITING_PAYMENT` (`paymentStatus` `FAILED` or `UNPAID`); while Stripe's page is open it is `PENDING`. Closing a page clears Stripe's `last_payment_error`, so a decline is read from the payment's `latest_charge` status.
- **Smallest price $0.50** (22 Dec 2026, dh1): Stripe can't take less, so Confirm Price raises `finalFee` to `minimumFee` (`models/request.js` and `lib/price.ts`, change both). The price cards add a "Smallest price" line when that happens.
- **Stripe keys** (22 Dec 2026): `STRIPE_SECRET_KEY` (a `sk_test_` key, test mode only) and `STRIPE_WEBHOOK_SECRET` in the server's `.env`. The sandbox is dh1's Pizza-hub one for now; a separate Bagit sandbox would show "Bagit" on Stripe's page. For local webhooks run `stripe listen --events checkout.session.completed,checkout.session.expired,checkout.session.async_payment_succeeded,checkout.session.async_payment_failed --forward-to localhost:8080/payments/webhook`. Without it, payments still settle from the result page and Request Details. Stripe API 2026-12-16 refuses `payment_method_types`; use `allowed_payment_method_types`.
- **AI chat** (22 Dec 2026): Google Gemini, `gemini-3.5-flash-lite` (Google refuses `gemini-2.5-flash` for new keys), through `@google/genai` in the server's `controllers/ai.js`; `POST /ai/chat` is open to everyone, logged in or not, and gets no account data. The key is `GEMINI_API_KEY` in the server's `.env` (from aistudio.google.com/apikey, free tier); without it the server still starts and the chat says it isn't set up. The system instruction is built on every question from the active categories (name, price, description, examples), the active areas, `timeSlots` and `minimumFee`, and forbids made-up requests, payments and statistics. Limits: the newest 20 messages, questions up to 500 characters, Bagit's earlier answers up to 3000, written in both `controllers/ai.js` and `lib/api/chat.ts`. A 503 from Gemini ("high demand") is tried once more after a second. Answers may link only to the pages listed in both `controllers/ai.js` and `components/chat/ChatText.tsx`; change both. The conversation lives in `sessionStorage` (`ask-bagit`), so it survives moving between the public pages and the dashboard.
- **Animations** (22 Dec 2026, dh1): Motion (`motion/react`), which the brief's tech stack lists. Public sections fade in with `FadeIn`; the app loading bag uses a CSS animation instead, because on a first visit the loading screen shows before any JavaScript runs.
- **Testing beside other servers** (22 Dec 2026): when ports 3000 and 8080 belong to someone else's session, test a copy of the client in the scratchpad (rsync without `node_modules` and `.next`, then `cp -al` the `node_modules`, since a symlink breaks Turbopack) on `[::1]:3001`, with a server on 8081 started with `CLIENT_URL="http://[::1]:3001"`.
- **Test cards** (22 Dec 2026): 4242 4242 4242 4242 (Visa, paid), 5555 5555 5555 4444 (Mastercard), 4000 0000 0000 0002 (declined); any future date and CVC.

Open. Ask dh1 when you reach them:
- Nothing yet.

## 7. Design updates

Moved to `docs/DESIGN.md`, section 6. When dh1 brings a design change, update that file, not this one.
