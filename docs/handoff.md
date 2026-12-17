# Bagit: handoff for Claude Code

Bootcamp Assignment 10 (category 0014), a Smart Waste Collection & Recycling Platform. Brand name: **Bagit**.
**Deadline: 23 Dec 2026. 60 marks.**

You are the senior developer. dh1 reviews every piece and runs all git commands himself. The design was made in FigCraft, which you can't open, so he will paste images of it.

## 1. Which source wins

1. What dh1 says in chat
2. This file: colours, sizes, structure, decisions
3. `docs/requirements.md`: features, routes, business rules
4. Pasted images: layout and wording. Take colours and sizes from section 4, never by eye.
5. The `dh1-code-style` skill: how to write and explain code. If you can't load it, tell dh1 before writing code.

Section 3 of this file replaces the folder layout in the skill. Everything else in the skill still applies.

If `docs/requirements.md` is missing, ask for it. Don't guess requirements.

## 2. Where things stand (17 Dec 2026)

| Part | State |
|---|---|
| Brand | Approved |
| Public pages, auth pages, error pages, legal pages, AI chat | Designed: desktop, tablet, mobile, light and dark |
| **Three dashboards** | **Not designed.** Don't invent them; dh1 will bring designs |
| Frontend folder structure | Approved |
| Server folder structure | Proposed, not yet approved |
| Code | Nothing written yet |

Build order: theme setup → Navbar → Footer → home sections → other public pages → auth → dashboards → polish → README.

The first branch is `feature/theme-setup`.

## 3. Structure

Two repos: `ph-assignment-10-client` and `ph-assignment-10-server`.

```
app/
  (public)/       navbar + footer layout: home, about, services, waste-categories, privacy, terms
  (auth)/         login, register
  (dashboard)/    one sidebar layout shared by all three roles
    dashboard/    customer: overview, request-pickup, requests, requests/[id], payments, profile
    operator/     dashboard, requests, requests/[id], recycling
    admin/        dashboard, requests, categories, operators, areas, centers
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

Proposed server: `index.js`, `database/`, `models/`, `routes/`, `controllers/`, `middleware/` (`verifyToken`, `verifyRole`). Confirm with dh1 before starting it.

## 4. Design values

### Colours

These are the exact values from the design file, under shadcn's token names.

| Token | Light | Dark | Used for |
|---|---|---|---|
| `background` | `#FFFFFF` | `#0B1F18` | page |
| `foreground` | `#0F4A37` | `#F2F7F1` | text |
| `card`, `muted` | `#E9F5EC` | `#143A2D` | cards, tinted sections |
| `popover` | `#FFFFFF` | `#143A2D` | menus, dropdowns (chosen for this handoff, not in the design file) |
| `primary`, `ring` | `#0F4A37` | `#FFC93C` | main button, the bag, the logo |
| `primary-foreground` | `#FFFFFF` | `#143A2D` | text on the main button |
| `secondary`, `accent` | `#CFEBD8` | `#24533F` | category picture background, soft tags |
| `muted-foreground` | `#4C6B5E` | `#A9C4B6` | smaller text |
| `border`, `input` | `#B9D6C4` | `#2E5C4A` | lines, field borders |
| `destructive` | `#A3261E` | `#FFB9AE` | errors, cancelled |

`card-foreground`, `popover-foreground`, `secondary-foreground`, `accent-foreground` all equal `foreground`.

Extra tokens. Add each one when a component first needs it:

| Token | Light | Dark | Used for |
|---|---|---|---|
| `hero` | `#FFC93C` | `#143A2D` | hero background, second colour in illustrations |
| `sun` | `#FFC93C` | `#FFC93C` | yellow in both themes |
| `band` | `#0F4A37` | `#1C4B3A` | "Where it goes" section and footer background |
| `band-foreground` | `#FFFFFF` | `#F2F7F1` | text on band |
| `band-muted` | `#CFEBD8` | `#A9C4B6` | smaller text on band |
| `band-border` | `#2E6B54` | `#33705A` | lines on band |
| `success` | `#14784A` | `#CFEBD8` | done |
| `success-foreground` | `#FFFFFF` | `#143A2D` | text on success |
| `destructive-soft` | `#FCE6E3` | `#4F211C` | background behind `destructive` text |

Yellow is for big areas, never for text on a light background.

### Fonts

- **League Spartan**: headings, card titles and big prices only. 800 for page and section headings, 700 for card titles.
- **Figtree**: everything else. 500 body, 600 nav links, 700 buttons and labels.
- Nothing smaller than 14px. Paragraphs at least 16px.

### Sizes

The design has three layouts: mobile (no prefix, drawn at 390), tablet (`md:`), desktop (`xl:`). The tablet layout, with the hamburger menu, stays until `xl`.

| | Mobile | `md:` | `xl:` |
|---|---|---|---|
| Hero headline, size / line | 68 / 66 | 100 / 96 | 124 / 118 |
| Section heading, size / line | 44 / 46 | 52 / 54 | 60 / 62 |
| Hero intro, size / line | 18 / 28 | 20 / 31 | 22 / 33 |
| Section padding, top and bottom | 64 | 84 | 104 |
| Page side space | 20 | 40 | 64 |
| Navbar height | 76 | 84 | 92 |

The last section before the footer and the price section use slightly more padding (72 / 88 / 112).

- **Letter spacing:** hero -4%, section headings -3%, card titles -2%.
- **`content-box`:** use `mx-auto max-w-6xl w-[90%]`. The skill says 95%, but 90% matches the side space in all three layouts.
- The hero and section heading sizes repeat on many pages, so make them utilities in `globals.css`.

### Parts

- **Main button:** 56 high, 28 side padding, fully round, 18px bold, `bg-primary`.
- **Second button:** the same shape with a 2px `foreground` border and no fill.
- Change both once in `components/ui/button.tsx`, not on each use.
- **Cards:** 24 radius, `bg-card`, no shadow, no border. Price calculator: 32 radius.
- **Fields:** 60 high, 14 radius, `border-input`, 20px semi-bold text, 18px bold label.
- **Category card:** 190 high picture area in `bg-secondary`, then title 30px, text 17px, underlined "Learn More".
- **Category grid:** 1 column, 2 at `md`, 4 at `xl`. Gaps 16 / 20 / 24.
- **How it works:** stacked rows (bag on the left) until `xl`, then 5 columns.
- **Why Bagit:** 1 column, 3 at `md`.
- **Chat button:** 68px circle, `bg-primary`, 4px ring in the page colour.

### Illustrations

They are in `docs/svg/`, in light colours. Turn them into small components so they follow the theme:

- `#0F4A37` becomes `fill-primary`
- `#FFC93C` becomes `fill-hero` or `stroke-hero`
- The chat bubble sits on the main button, so it uses `fill-primary-foreground`
- On the footer and other band areas, the logo is `sun`

The five step bags share one bag shape, so one component with a changing inner icon is enough.

### Wording

Like a helpful neighbour with a van. Short words. No preaching about the planet, never promise "instant", never joke about money or problems. Example: "Your payment didn't go through. Try again."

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

Tag colours in the design: Requested = `sun` with dark green text, Scheduled = `secondary`, Completed = `success`, Cancelled = `destructive-soft` with `destructive` text. The other statuses have no colour yet; ask before choosing.

## 6. Decisions

Made:
- The Admin adds and manages recycling centers. The brief doesn't say who does.
- Both light and dark themes.

Open. Ask dh1 when you reach them:
- **Category pictures.** Categories must come from MongoDB with an image the Admin uploads, but the designed illustrations change colour with the theme, which an uploaded image can't. Possible answer: use the illustration for the four known categories and the uploaded image for any other.
- Stripe or SSLCommerz.
- Colours for the remaining status tags.
- The server structure in section 3.

## 7. Design updates

Design changes are made in another Claude chat that can open FigCraft. dh1 will bring back a short note, new images or both. When he does, change the code, then update section 4 of this file if a value changed and add a line here.

| Date | Change |
|---|---|
| 17 Dec 2026 | First handoff |
