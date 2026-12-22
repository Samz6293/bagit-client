# Bagit design spec

The values here were read from the FigCraft file, so they are exact. Last synced: **17 Dec 2026**.

**This file replaces sections 4 and 7 of `docs/handoff.md`.** Where they differ, this file is right.

## 1. How to build from a screenshot

1. Find the page in section 5. Read its spec before looking at the image.
2. Use the image for arrangement and wording. Use this file for every colour, size, gap and radius. **Never estimate a value from a screenshot**; they are scaled.
3. Build from the shared parts in section 4 first. Only make something new when nothing there fits.
4. Compare your result at **390, 768 and 1280** wide, in light and dark.
5. If the image and this file disagree, or the page isn't in section 5, stop and ask dh1. Don't invent a design.

All numbers are px. `mobile / md / xl` means no prefix, `md:` and `xl:`. A single number applies everywhere.

Put sizes that aren't on Tailwind's scale into named utilities in `globals.css` (section 3), never as `[...]` in JSX. When a one-off value is within 2px of a scale step, use the step.

## 2. Colours

Use token names only. Dark mode swaps the values, so components almost never need a `dark:` class.

### shadcn tokens

| Token | Light | Dark | Used for |
|---|---|---|---|
| `background` | `#FFFFFF` | `#0B1F18` | page, fields, form card, dialog |
| `foreground` | `#0F4A37` | `#F2F7F1` | text, outline button, icons |
| `card`, `muted` | `#E9F5EC` | `#143A2D` | cards, tinted sections, menu item hover |
| `popover` | `#FFFFFF` | `#0B1F18` | menus, dropdowns |
| `primary`, `ring` | `#0F4A37` | `#FFC93C` | main button, bag, logo |
| `primary-foreground` | `#FFFFFF` | `#143A2D` | text on primary |
| `secondary`, `accent` | `#CFEBD8` | `#24533F` | picture areas, soft tags |
| `secondary-foreground` | `#0F4A37` | `#CFEBD8` | text on secondary |
| `muted-foreground` | `#4C6B5E` | `#A9C4B6` | smaller text |
| `border`, `input` | `#B9D6C4` | `#2E5C4A` | lines, field borders |
| `destructive` | `#A3261E` | `#FFB9AE` | error text and borders |

`card-foreground`, `popover-foreground` and `accent-foreground` equal `foreground`.

### Extra tokens (add when first needed)

| Token | Light | Dark | Used for |
|---|---|---|---|
| `hero` | `#FFC93C` | `#143A2D` | page tops, auth and error pages, banner, second colour in illustrations |
| `sun` | `#FFC93C` | `#FFC93C` | always yellow: headings and logo on `band`, Requested tag |
| `sun-foreground` | `#0F4A37` | `#143A2D` | text on `sun` |
| `band` | `#0F4A37` | `#1C4B3A` | dark green sections, footer |
| `band-foreground` | `#FFFFFF` | `#F2F7F1` | text on band |
| `band-muted` | `#CFEBD8` | `#A9C4B6` | smaller text on band |
| `band-border` | `#2E6B54` | `#33705A` | lines on band |
| `success` | `#14784A` | `#CFEBD8` | success notice, Completed tag |
| `success-foreground` | `#FFFFFF` | `#143A2D` | text on success |
| `picture` | `#CFEBD8` | `#CFEBD8` | category picture area; stays light so uploaded images show in dark mode |
| `destructive-soft` | `#FCE6E3` | `#4F211C` | error notice, Cancelled tag |

Dialog shade: `shade`, `#06140F` at 60%, both themes. `components/ui/dialog.tsx` already has the shade, shape and close button below, for every dialog.

**Rules**
- Yellow is never text on a light background.
- No shadows and no gradients.
- Cards have no border. Colour separates them from the page.

## 3. Type and spacing

**Fonts:** League Spartan for headings, card titles and big prices. Figtree for everything else.

### Heading utilities

| Utility | Size / line | Weight | Spacing | Used for |
|---|---|---|---|---|
| `heading-hero` | 68/66 · 100/96 · 124/118 | 800 | -4% | homepage hero only |
| `heading-page` | 56/55 · 72/70 · 100/98 | 800 | -4% | Services, Categories, About |
| `heading-plain` | 52/52 · 84/84 · 100/98 | 800 | -3% | Login, Register, legal pages |
| `heading-error` | 52/52 · 84/84 · 88/88 | 800 | -3% | error pages |
| `heading-section` | 44/46 · 52/54 · 60/62 | 800 | -3% | every section heading |
| `heading-banner` | 46/46 · 56/56 · 56/56 | 800 | -3% | yellow banner |

```css
/* pattern for each one */
@utility heading-section {
    @apply font-heading font-extrabold text-[44px] leading-[46px] tracking-[-0.03em]
        md:text-[52px] md:leading-[54px] xl:text-[60px] xl:leading-[62px];
}
```

### Other text

- **Card titles:** 700, -2% (Category row name is -3%). Sizes are in each spec.
- **Page intro** under `heading-page`: 18/28 · 21/32 · 24/36, weight 500, `foreground`.
- **Page intro** under `heading-plain` and `heading-error`: 18/27 · 22/33 · 24/36.
- **Body in cards and lists:** 17 to 19, weight 500, `muted-foreground`.
- **Labels, buttons, text links:** 18, weight 700. Text links are underlined.
- **Smallest text:** 15 in the chat header, 16 elsewhere.

### Spacing

| | mobile | md | xl |
|---|---|---|---|
| Page side space | 20 | 40 | 64 |
| Section padding, top and bottom | 64 | 84 | 104 |
| Larger section padding | 72 | 88 | 112 |

- **`content-box`:** `mx-auto max-w-6xl w-[90%]`. This gives the side space above and a 1152 content width.
- "Larger" padding applies where a spec says so.

**Radius:** field 14 · menu 18 · small card 24 · card 28 · big panel 32 · buttons and tags fully round.

## 4. Shared parts

### Buttons (`components/ui/button.tsx`)
- **Main:** height 56, side padding 28, fully round, 18 bold, `bg-primary text-primary-foreground`.
- **Second:** same shape, 2px `foreground` border, no fill.

### Field
- Label 18 bold, 10 below it the input.
- Input: height 60, side padding 22, radius 14, 2px `input` border, `bg-background`, text 20 semi-bold.
- **Password:** "Show" on the right, 16 bold, underlined.
- **Error:** border turns `destructive`; message 6 below, 16/24, weight 600, `destructive`.
- **Message line:** always there, even when empty, so the form doesn't move when a message appears. Fields are 12 apart because of it. Keep messages short enough for one line on a phone (19 Dec 2026).

### Notice
Not used on Login and Register: those use toasts (20 Dec 2026).
- Radius 14, padding 16 by 20, text 18/27, weight 600.
- Problem: `destructive-soft` with `destructive`. Good: `success` with `success-foreground`.

### Toast (`components/ui/sonner.tsx`)
- 400 wide, bottom centre, 32 from the bottom. On phones full width, 20 from the edges.
- Radius 18, padding 16, 18 on the right, 14 between icon, words and close.
- Icon: 36 circle. Title 18/24 bold. Text 16/23, 2 below. Close icon 13, line 2.5.
- Done: `success` with `success-foreground`, check icon. Problem: `destructive-soft` with `destructive`, "!" icon.
- News (`sun`, bell, `toast.info()`) and Busy (`card` with a `border` line, spinner, `toast.loading()`) are both built.
- Use a toast for what happened to the whole action, a field message for what's wrong with one field.

### Navbar
- Height 76 / 84 / 92. Sticky: stays at the top while scrolling, with its own `hero` background (added in code, 18 Dec 2026).
- Logo: bag 34x41, 10 gap, "Bagit" 38/38, League Spartan 800, -4%, all `primary`.
- **xl:** logo · links (18, weight 600, 36 gap) · theme icon, Login (bold text), Register (main button), 24 gap.
- **Link states** (added in code, not in the design file): 2px underline, 8 below the text, on hover and on the current page.
- **Below xl:** logo · theme icon and menu icon, 20 gap.
- **Logged in, xl:** adds a Dashboard link (gap becomes 32). Login and Register become a 44 circle with the first letter (`bg-primary`), the name in 18 bold and a small arrow.
- **Logged in, below xl:** a 40 circle between the theme icon and menu icon.
- Theme icon: moon in light, sun in dark. 26, line 2.2, round ends.
- The design shows 76 high on tablet for auth, error, legal and menu screens. Use 84 everywhere so the bar doesn't jump.

### Profile menu
- Width 220, radius 18, 2px `border`, `bg-popover`, padding 12 to the items.
- Items: height 46, radius 10, side padding 14, text 18 weight 600. Highlighted item `bg-muted`. Items: Profile, Logout.

### Open menu (below xl)
- Fills the screen in `hero`. The navbar stays, with a close icon instead of the menu icon.
- Links: League Spartan 800, -3%, 48/72 mobile, 80/108 md. They start 32 / 56 below the navbar.
- Buttons stay at the bottom, 32 / 56 from the edge. Mobile: stacked, full width, 12 gap. md: side by side, equal width, 16 gap.
- Logged out: Register (main), Login (second).
- Logged in: Dashboard comes first in the links. Above the buttons, "Logged in as Sara" (18, weight 600). Buttons: Profile (main), Logout (second).

### Page top (Services, Categories, About)
- `hero` background behind the navbar, heading and intro.
- Space from navbar to heading 28 / 44 / 64. Heading to intro 16 / 20 / 20. Below the intro 48 / 64 / 88.

### Banner
- Section padding is the standard 64 / 84 / 104. Text: "Got a pile? We'll take it." Button: Request Waste Pickup.
- **md and xl:** one row, centred, padding 56, radius 32, `bg-hero`, `heading-banner`. On md the text wraps to two lines.
- **mobile:** stacked, padding 36 by 28, 24 gap, radius 28. The button keeps its own width.

### Footer
- `bg-band`. Logo in `sun`. Column titles 18 bold `band-foreground`. Links 18/34 `band-muted`. Sentence 18/28 `band-muted`.
- **xl:** top padding 80. Logo and sentence (503 wide) on the left, four columns on the right, 64 between columns.
- **md:** top padding 64. Logo block, then the four columns in one row 44 below it, spread across the full width (`justify-between`, at least 20 apart).
- **mobile:** top padding 56. Columns in a 2x2 grid, 20 across (minimum), 32 down. Each column is as wide as its content (`grid-cols-fit-2`), so the email fits at 320; links use `wrap-anywhere` so it breaks rather than overflows below that.
- Bottom row: 40 / 48 / 64 below the columns, 1px `band-border` on top, 28 padding, text 16 `band-muted`. Copyright left, legal links right. On mobile they stack. Space under it 32 / 36 / 40.
- Columns: Pages (Home, About Us, Services, Categories), We take (the active categories), Follow (Facebook, Instagram, X, YouTube), Contact (hello@bagit.example, +00 000 000 000).

### Tags
Fully round, bold text. In dashboards: height 33, side padding 14, 16 bold. Labels and colours live in `lib/status.ts`.

| Status | Background | Text |
|---|---|---|
| Requested, Awaiting payment | `sun` | `sun-foreground` |
| Approved, Scheduled, Collected | `secondary` | `secondary-foreground` |
| Paid, Completed | `success` | `success-foreground` |
| Rejected, Cancelled | `destructive-soft` | `destructive` |

Read from the Parts page, "Dashboard parts" (22 Dec 2026).

### Illustrations (`docs/svg/`)
- `#0F4A37` → `fill-primary`. `#FFC93C` → `fill-hero` or `stroke-hero`. Chat bubble → `fill-primary-foreground`.
- Category pictures are 120x124, centred on `bg-secondary`.

## 5. Pages

### Home

**Hero** · `bg-hero`, height 820 / 740 / 740, anything outside is cut off
- Navbar to headline 28 / 48 / 72. `heading-hero`: "Bag it." then a new line, "We'll take it."
- Intro 18/28 · 20/31 · 22/33, `foreground`, max width full / 400 / 500.
- Gaps between headline, intro and buttons: 20 / 24 / 28.
- Buttons stacked with 12 gap below xl, in a row with 14 gap on xl.
- Bag with folds (`hero-bag.svg`), cut off at the bottom:

| | mobile | md | xl |
|---|---|---|---|
| Bag width | 350 | 430 | 580 |
| Bag top, from the top of the hero | 520 | 336 | 226 |
| Side | centred | 30 cut off at the right | 16 cut off at the right |

**What we take** · `bg-background`, standard padding
- Heading to cards 32 / 44 / 44. Grid 1 / 2 / 4 columns, gap 16 / 20 / 24.
- Card: radius 24, `bg-card`. Picture area 190 high.
- Text padding 22 top, 24 sides, 26 bottom, 8 gap. Title 30. Text 17/25. The text is the category's examples, not its description (19 Dec 2026). "Learn More" 17 bold underlined.

**How it works** · `bg-card`, standard padding
- Heading to steps 32 / 56 / 56.
- **Below xl:** rows with 36 gap, bag left, text right with 20 gap, centred vertically.
- **xl:** 5 columns, 28 gap, text 24 below the bag.
- Bag 120x146. Title 28 bold. Text 18/27, 8 below the title.

**What will it cost?** · `bg-background`, larger padding
- **xl:** text (500 wide) left, calculator (580 wide) right, centred vertically. Below xl they stack, 32 / 40 gap.
- Text 20/31 `muted-foreground`, 22 below the heading.
- Calculator: radius 32, `bg-card`, padding 24 / 40 / 40, 26 between rows.
- Rows: "Waste type" (select), "Weight in kg" (input), then the sum (18, `muted-foreground`) left and the price right (League Spartan 800, 48/50 · 56/56 · 56/56, -3%).

**Why Bagit** · `bg-background`, top and bottom padding 72 / 88 / 112. The calculator above has no bottom padding, so the gap still holds when it is hidden
- Heading to list 32 / 48 / 48. 1 column, 3 from md. Gap 32 / 28 / 48.
- Title 30/33 · 28/31 · 36/38. Text 19/29, 12 below.

**Why recycling matters** · `bg-card`, standard padding. Replaced "Where it goes" (18 Dec 2026).
- Heading in `foreground`. Intro 22 below it, `muted-foreground`, max width full / 560 / 640, 18/28 · 20/30 · 22/32.
- Intro to list 32 / 48 / 48.
- Each row has a 1px `border` line on top and 22 / 26 / 26 padding above and below.
- Rows come from the categories: name, then `becomes` and `impact`, each on its own line. Name in `primary`, text in `muted-foreground`.
- **mobile:** stacked, name 34/38, text 18/28, 6 gap.
- **md:** name 38/42 in a 190 column, 40 gap, text 20/30.
- **xl:** name 44/48 in a 320 column, 40 gap, text 22/32.

**Good questions** · `bg-background`, larger padding
- **xl:** heading left (360 wide, two lines), list right (720 wide). Below xl they stack, 32 / 40 gap.
- Use shadcn Accordion. Question 20 bold on mobile, 24 from md. Plus and minus icons 18, line 3.
- Rows: 26 padding, 1px `border` line below. The first row has no top padding. Answer 19/30 `muted-foreground`, 12 below.

### Services

Page top: "What we do for you" / "Pick what you need gone. We collect it, weigh it and sort it."

**Cards** · top padding 48 / 64 / 88, bottom 64 / 84 / 104
- 1 / 1 / 2 columns, gap 16 / 20 / 24. Radius 28, `bg-card`.
- **md and xl:** height 240, picture area 190 wide on the left, text centred vertically, 28 side padding.
- **mobile:** picture area 180 high on top, text below with padding 30 by 28.
- Title 32/34. Text 18/27. "Request Pickup" 18 bold underlined. 10 gap.

**Every pickup includes** · `bg-card`, standard padding
- Heading to list 32 / 40 / 48. 1 / 2 / 4 columns. Gap 28 / 36 down and 40 across / 40.
- Title 30/33. Text 18/28, 10 below.

Then Banner.

**Server down / no active category** (replaces the cards)
- The same card as on the Categories page. "Every pickup includes" stays, the Banner is hidden.
- Server down: "We can't load our services" / "Our server isn't answering. It's nothing you did. Please try again in a few minutes." Try again (main), Go to Home (second).
- None active: "Nothing to collect just yet" / "We're not taking any waste types right now. New services will show up here as they're added." Go to Home (main).

### Categories

Page top: "What goes in the bag?" / "Find your waste type, see examples and check the price per kg."

**List** · top padding 48 / 64 / 88, bottom 64 / 88 / 112. Radius 28, `bg-card`.
- **xl:** full-width rows, 24 gap, height 240. Picture area 240 wide · text (36 padding) · price and button (260 wide, centred vertically, 18 gap).
- **md:** 2 columns, 20 gap. **mobile:** 1 column, 16 gap. Both use the tall card: picture area 180 high, text padding 26 by 24, then price, then button with 16 gap. Bottom padding 28.
- Name 42/44, -3%. Description 19/29 `muted-foreground`. Examples 18/27 weight 600 `foreground`. "Details" 18 bold underlined (the design file says "Learn More"; changed to match the brief, 19 Dec 2026). 12 gap.
- Price: League Spartan 800, 46/46, -3%. "per kg" 18 weight 600 `muted-foreground`, 8 gap.

**Server down / no active category** (replaces the list)
- One card, radius 28, `bg-card`. Mobile: picture area 300 high on top. From md: one row, 360 high, picture area 260 wide (360 on xl).
- Picture area `bg-secondary`, bag 240. Server down: full bag in `primary` with a `primary-foreground` "!". None active: dashed outline of the bag in `primary`.
- Text padding 28 by 24 / 32 by 36 / 40 by 64, centred vertically, 16 gap. Heading 42/44 · 46/46 · 56/56, 700, -3%. Text 20/30 `muted-foreground`.
- Buttons 16 further down, 16 gap: stacked and full width on mobile, one row from md.
- Server down: "We can't load the list" / "Our server isn't answering. It's nothing you did. Please try again in a few minutes." Try again (main), Go to Home (second).
- None active: "Nothing to bag just yet" / "We're not taking any waste types right now. New ones will show up here as soon as they're added." Go to Home (main).

**Category details** (opens from Details)
- **xl:** centred dialog, 560 wide, radius 28, `bg-background`. The same 560 dialog on md.
- **mobile:** slides up from the bottom, full width, only the top corners rounded (28).
- Picture area 180 high, `bg-secondary`. Close button: 44 circle, `bg-background`, 20 from the top and right.
- Name 48/48 · 800, -3%. Text 18/28. "What we take" 18 bold. Bulleted examples 18/30. 14 gap. Side padding 20 on mobile, 32 otherwise.
- Bottom row: price (44, mobile 36) left, Request Pickup button right. On phones too narrow for both, the button goes below the price.

### About

Page top: "The helpful neighbour with a van" (on xl, "with a van" is on its own line) / "Bagit makes getting rid of waste at home easy, and makes sure it's dealt with properly."

- **What we do** · `bg-background`. Padding 64 / 84 / 112. xl: heading left (360), story right (720). Below xl stacked, 22 to 28 gap. Story 20/32 · 24/37 · 28/42, `foreground`.
- **Three people, one pickup** · `bg-card`, standard padding. 1 column, 3 from md. Gap 28 / 28 / 48. Heading to list 32 / 40 / 48. Title 36/38 · 30/33 · 36/38. Text 19/29, 12 below.
- **Why sorting matters** · `bg-band`, standard padding, heading in `sun`. 1 column, 3 from md, same gaps. Facts 20/30 · 20/30 · 24/35, weight 600, `band-foreground`.
- Then Banner.

### Login and Register

The whole page is `bg-hero`. No footer.

- **xl:** words left, form right (520 wide), both starting 40 below the navbar. A bag without folds sits under the words: 540 wide, left edge on the content edge, starting 456 from the top of the page, cut off at the bottom.
- **Below xl:** words, then the form at full width, 28 / 48 below. No bag.
- Space from navbar to words 24 / 56 / 40. Heading to intro 8 / 16 / 24.
- `heading-plain`. Login: "Welcome back" / "Ask for a pickup, or see how your last one is going." Register: "Let's clear that pile" / "Make an account, then tell us what to pick up."

**Form card:** `bg-background`, radius 24 / 32 / 32, padding 28 by 20 / 48 / 48, 24 between every item (12 between the fields and the main button, see Field).
1. Continue with Google (second button, full width), with Google's logo, 20, in its own colours (dh1, 20 Dec 2026)
2. Line, "or" (16), line. Lines are 2px `border`.
3. Fields. Login: Email, Password. Register: Full name, Email, Phone number, Password (at least 8 characters)
4. Main button, full width
5. Register only: "By registering you agree to our Terms and Conditions and Privacy Policy." 16/24 `muted-foreground`, centred
6. "New to Bagit? Register" or "Already have an account? Login", 18/27 weight 600, centred

**Messages**
- Wrong login: both fields turn red with no text under them, and a toast: "Wrong email or password / Check both and try again." Never show which of the two was wrong (dh1, 20 Dec 2026)
- Field errors: "Already in use. Login instead.", "This isn’t a phone number." and "This phone number is too short."
- Toasts: "Welcome back, Sara" · "You're registered / Taking you to your dashboard…" · "We couldn't log you in", "We couldn't register you" and "We couldn't open Google" with what to do next · Google cancelled, failed, or the email already has a password

### Error pages

Whole page `bg-hero`, navbar, no footer. All four built in `components/errors/ErrorPage.tsx`; the 500 page is `app/error.tsx`, and `app/global-error.tsx` when the root layout itself breaks (22 Dec 2026).

| Page | Heading | Text | Main | Second |
|---|---|---|---|---|
| 404 | We can't find that page | The link may be old, or the address may have a typing mistake. | Go to Home | Explore Services |
| 500 | Something broke on our side | It's nothing you did. Please try again in a few minutes. | Try again | Go to Home |
| 401 | Please log in first | You need an account to see this page. Log in and we'll take you straight to it. | Login | Register |
| 403 | This page isn't for your account | You're logged in, but your account can't open this page. | Go to Dashboard | Go to Home |

- `heading-error`, intro below it, then buttons. Navbar to heading 24 / 40 / 88. Heading to intro 12 / 16 / 20. Intro to buttons 24 / 28 / 36.
- Buttons: mobile stacked and full width with 12 gap; otherwise a row with 16 gap.
- The bag has no folds and carries the number in `primary-foreground`, League Spartan 800, -4%, centred:

| | mobile | md | xl |
|---|---|---|---|
| Bag width | 310 | 500 | 592 |
| Bag position | centred, 510 from page top | centred, 500 from page top | right side, 140 from page top |
| Number size | 116 | 190 | 220 |
| Number, from the top of the bag | 186 | 300 | 360 |

The bag is cut off at the bottom of the screen.

### App loading

Status: built (22 Dec 2026), `app/loading.tsx`. FigCraft page "Login and errors", frame "App loading".

- Whole screen `bg-hero`, centred: the bag 160 x 193 in `primary`, 20 below it "Just a second…" 20/30 · 22/32 · 22/32, weight 600 (`loading-text`).
- The bag bobs 12 up and back every 1.4s (`animate-bob`, CSS, so it moves before JavaScript loads); still for people who reduce motion.
- Shows only while a page without its own skeleton loads; dashboards and lists show their skeletons.

### Animations

Status: built (22 Dec 2026), with Motion (`motion/react`).

- Public pages: every section below the hero fades in and rises 24, 0.5s, the first time 15% of it is on screen (`components/shared/FadeIn.tsx`). The hero shows at once.
- The chat panel eases in from 16 lower, 0.2s.
- `MotionProvider` in the root layout turns all movement off for people who ask their device to reduce motion.

### Privacy Policy and Terms

- Top: `bg-hero`, `heading-plain`, intro. Navbar to heading 28 / 48 / 64, heading to intro 12 / 16 / 16, below the intro 40 / 56 / 72. Then the body, then the footer.
- Body padding: top 56 / 72 / 96, bottom 72 / 88 / 112.
- **xl:** "On this page" links left (360 wide, 18/40, weight 600), text right (720 wide). Below xl the links are hidden.
- Blocks 48 apart. Heading 34/38, 700, -2%. Text 19/31 `muted-foreground`, 12 below.
- Ask dh1 to paste the wording when you build these.

### AI chat ("Ask Bagit")

Status: built (22 Dec 2026), `components/chat/`, on every public and dashboard page (not on Login, Register or the error pages). Checked at 280–1280 in both themes.

- **Button:** 68 circle, `bg-primary`, 4px ring in `background`, speech bubble 32x31.
- **Panel:** 400x640 on md and xl, 32 from the right and bottom. On mobile it fills the screen with no radius or border.
- Panel: radius 28, 2px `border`, `bg-background`.
- **Header:** `bg-hero`, height 86. Bag, "Ask Bagit" (28/30, 800, -3%), "AI helper. It can get things wrong." (15), close icon.
- **Start:** "What are you throwing away?" 34/36, 800, -3%. Text 17/26 `muted-foreground`. Four suggestions: height 48, radius 16, `bg-card`, 17 weight 600, 10 gap.
  - Where does a pizza box go? · How is glass recycled? · How do I ask for a pickup? · How can I make less waste?
- **Messages:** 17/25, padding 12 by 16, radius 20 with one 4 corner, 14 gap.
  - Person: right side, `bg-primary text-primary-foreground`, bottom-right corner 4.
  - Bagit: left side, `bg-card`, bottom-left corner 4, up to 296 wide. Links inside are bold and underlined.
- **Thinking:** a Bagit message with three 10 dots at 100%, 60% and 30%.
- **Error:** a Bagit message in `destructive-soft` with `destructive` text: "I couldn't answer that. Your question is still here, so you can try again." and a "Try again" link.
- **Message box:** field 50 high, fully round, 2px `input` border, "Type your question". Send button 48 circle, `bg-primary`, up arrow.
- **In code** (22 Dec 2026): button 20 from the right and bottom on phones; the panel is never taller than the screen less 32 above and below (`chat-panel`). The thinking dots pulse. Bagit's "- " lines show as a list. The send button fades to 50% while Bagit answers; typing the next question still works. Escape and links in answers close the panel. Utilities: `chat-title`, `chat-heading`, `chat-text`, `chat-note`, `chat-panel`; radii `bubble` 20, `idea` 16, `tail` 4.

### Dashboards

Designed in FigCraft, page "Dashboards" (seen 19 Dec 2026). Only the parts and pages below are written here yet: read the file before building any other dashboard page, and add a section for it.

### Dashboard layout

Status: built (20 Dec 2026). Shared by every dashboard page, all three roles.

- **Sidebar, xl:** 256 wide, `bg-hero`, padding 22 top, 20 sides, 24 bottom. Logo to links 38. Sticky and as tall as the screen, so Logout stays in view (added in code; the design draws it as long as the page).
- **Sidebar, below xl:** opens from the menu button and slides in from the right, 300 wide, over the shade. Close icon 18, 30 from the top, 20 from the right (40 from md).
- **Bar, xl:** height 84, `bg-background`, 1px `border` line below, side padding 32. Left: the page's name, 18 weight 600 `muted-foreground`: "Customer dashboard" on the overview, the sidebar link's name on other pages. Right: theme, bell, profile.
- **Bar, below xl:** height 76 / 84, `bg-hero`, side padding 20 / 40. Logo, then theme, bell, profile circle, menu. Sticky, like the navbar.
- The bell is added with notifications.
- **Page:** bottom padding 48 / 64 / 64, 20 / 24 / 24 between sections. Uses the full width, no maximum.
- **Overview heads:** "Hi Sara", then Customer: "Here’s what’s happening with your waste." Operator: "Here are your jobs and how much you’ve collected." Admin: "Here’s how Bagit is doing."

### Dashboard parts

Status: new (20 Dec 2026). Used by the profile pages and the operator popups below.

**Sidebar links**
- Link: height 46, fully round, side padding 18, 18 weight 600, 6 between links. Current page: `bg-primary text-primary-foreground`, weight 700.
- Profile is the last main link for all three roles, above the space that pushes Go to Home and Logout to the bottom. The same order in the sidebar that opens on small screens.

**Page head**
- Heading 52/52, League Spartan 800, -4%. Intro 20/30 `muted-foreground`, 8 below.
- Page padding: top 28 / 36 / 36, sides 20 / 40 / 32. Page head to content 24.

**Dashboard field** (smaller than Field in section 4)
- Label 17/22 bold, 8 below it the input: height 56, radius 14, 2px `input` border, `bg-background`, text 18/24 weight 600, text starts 20 from the edge.
- Can't be changed: `bg-card`, and the label says "(can’t be changed)".
- Error: border and message in `destructive`, message 16/22 weight 600, 8 below. The design file only adds the message's space when there is an error; in code, keep the space always there like Field, so nothing moves.
- Photo: the same size, 2px dashed `foreground` border (7 line, 6 gap), `bg-card`, "Add a photo" 17 bold, centred.

**Popup**
- 560 wide, radius 28, 1.5px `border`, `bg-background`, padding 28, 20 between items. Centred over the shade. On mobile the full width, 20 from each edge, and it scrolls when it is taller than the screen.
- Title 34/36, 700, -3%. Close icon 18, line 2.6, on the right.
- Fields: 2 columns from md, 1 on mobile. Gap 14 across, 16 down.
- Stop button (Turn Off, Delete): the main button's shape, `bg-destructive-soft text-destructive`. 12 between buttons.

### Profile (Customer, Operator, Admin)

Status: built (22 Dec 2026). Change Photo uploads to imgbb at once and saves without Save Changes, with the Busy toast while it uploads
Routes: `/dashboard/profile`, `/operator/profile`, `/admin/profile`
Uses: Dashboard parts, main and second button, Toast

**Page head:** "Your profile", then:
- Customer: "Keep this right so we can find you."
- Operator: "Customers see your name and number, so keep them right."
- Admin: "Keep your details up to date."

**Form card** · `bg-background`, 1.5px `border`, radius 24, padding 24, 24 between photo, fields and button
- **Photo row:** 96 circle, `bg-primary`, first letter 42 bold `primary-foreground`. "Change Photo" (second button) 20 to the right. "JPG or PNG, up to 2 MB" 17 `muted-foreground`, 20 after it; on mobile it goes below, with 16 gap.
- **Fields:** gap 16 across, 20 down. The last field in a row stretches to fill it.

| | mobile | md | xl |
|---|---|---|---|
| Customer | 1 column | Name, Email · Phone, Address | Name, Email, Phone · Address full width |
| Operator, Admin | 1 column | Name, Email · Phone full width | Name, Email, Phone |

- Labels: "Full name", "Email (can’t be changed)", "Phone number", and for the Customer "Address". The phone number is required for an Operator. For an Admin it is optional, and the label is "Phone number (optional)".
- "Save Changes" (main button), as wide as its text.

**States**
- Customer without a phone number (joined with Google): the field is empty, with "Add your number so we can call you about your pickups." 8 below it, 17/25 `muted-foreground`.
- Saved: toast "Your profile is saved".
- Not saved: toast "That didn’t save / Your changes are still here." with "Try Again".

### Operators (Admin)

Status: built (22 Dec 2026)
Route: `/admin/operators`
Uses: Admin list pages, Operator popups, Toast

**Page head:** "Operators", then "The people who collect the waste." Button: "Add Operator".

**Filters:** Search by name or email. Status: All, Active, Inactive. Sort by: Name, Most jobs. Six a page, with the page buttons.

**Row:** name · email · phone | "96 jobs" · "770 kg" (an operator with none says "No jobs yet") | Active or Inactive tag | "View Details", which opens Operator details.

**Not drawn, decided in code** (22 Dec 2026)
- Details buttons: Edit Details always. Turn Off or Turn On for an operator with jobs; Delete for one who never had a job; both Turn On and Delete for an inactive one with no jobs. Turn On is the second button.
- The job rows are the jobs still open (Approved to Paid), soonest pickup first. None: "No open jobs right now." Below 375 wide the status goes under the number.
- Turn Off and Turn On act at once, with no confirm popup, and the details popup stays open.
- Toasts: "Omar Aziz is off / They can’t login or get jobs any more." With open jobs: "Give their 3 open jobs to someone else in Requests." Turned on: "Omar Aziz is on / They can login and get jobs again." Saved: "Omar Aziz is updated / Your changes are saved." Deleted: "Leo Grant is deleted / Their account is gone."
- Delete popup: "Delete Leo Grant?", "They haven’t had any jobs yet, so it’s safe to delete their account. You can’t undo this.", "Delete Operator" and "Keep It".
- Edit with a photo already there: the photo box says "Change Photo".
- A turned-off operator who tries to login gets "Your account is turned off. Ask the Admin to turn it on."

### Admin overview

Status: built (22 Dec 2026)
Route: `/admin/dashboard`
Uses: Page head with button, Tags, Popup (Add an operator)

- Head "Hi Amira", "Here’s how Bagit is doing.", "Add Operator" opens the Add an operator popup.
- **Waiting banner** (only when requests wait): `bg-sun`, radius 24, padding 22 / 24 / 22 / 28. "18 requests are waiting for you" (step-title), "Approve them and choose an operator, or reject them with a reason." 18/26 medium. "Review Requests" links to Requests: `bg-sun-foreground text-sun` in both themes, so it stays dark on the yellow.
- **Number cards:** `bg-card`, radius 24, padding 22 / 24 / 20, label 17/22 semibold `muted-foreground`, number 42/44 League Spartan bold (`stat-number`). Two a row on phones, three from md.
- **Charts** (cards: `bg-background`, 1.5px `border`, radius 24, padding 24, title step-title):
  - Requests, Revenue and Waste each month: the last six months, bars `bg-primary` with the top corners 10, number above 16 bold, month below 16 medium. Two side by side from md, Waste across both. A month with nothing has no bar.
  - Waste by type and Recycled or not: rings, colours `chart-1` to `chart-5` (from the Chart parts): Plastic and Recycled `chart-1`, Paper `chart-2`, Glass `chart-3`, Metal `chart-4`, Not recycled and Other `chart-5`. Categories keep their colour by the order they were added, never by kg; past four they add up as Other. Side by side from xl.
  - Waste by area, Recycled at each center: name and kg, then a 10 high `chart-1` bar, longest first, five at most.
- **Newest requests** (six, "See all" to Requests) and **Request status** (every status's tag and count): side by side from xl, the list two thirds.
- Loading: nine card skeletons and two chart skeletons. Didn't load: "We couldn’t load the numbers" with Try Again.

### Categories (Admin)

Status: built (22 Dec 2026)
Route: `/admin/categories`
Uses: Admin list pages, Popup, Dashboard field, Toast

- Head "Categories", "The waste types customers can pick, and their prices.", "Add Category".
- Filters: Search by name. Status. Sort by: Name, Most requests, Highest price.
- Row: name · what we take | "$0.50 per kg" · "612 requests" or "Never used" | tag | Edit.
- Popup "Add a category" / "Edit Plastic": Name, Price per kg · Picture (the photo box, "Change plastic.png"), Status · Description · and, not drawn, What we take (comma between each), What it becomes (optional), Why it helps (optional).
- In use: "612 requests use this, so it can be turned off but not deleted." with Save Changes and Turn Off (when active). Never used: Save Changes and Delete Category.
- Turn off popup: "Turn off Plastic?", "Customers won’t be able to pick it any more. Old requests stay as they are, and you can turn it back on.", Turn Off and Keep It On. Delete popup like the area one.
- Toasts: added (as for areas), "Plastic is updated / It’s now $0.50 per kg." when the price changed, otherwise "Your changes are saved.", "Plastic is turned off / Customers can’t pick it any more.", "… is turned on", "… is deleted".

### Recycling Centers (Admin)

Status: built (22 Dec 2026)
Route: `/admin/centers`
Uses: Admin list pages, Popup, Toast

- Head "Recycling centers", "Where operators take the sorted waste.", "Add Center". Sort: Name, Most recycled.
- Row: name · address | "2,940 kg" · "recycled" (unused: "Never used" · "0 kg") | tag | Edit.
- Popup: Name, Status · Address. Used: "2,940 kg was recycled here, so it can’t be deleted. Set it to Inactive to stop new ones." Unused: Delete Center, then "Delete Old Glass House?" like the area one.

### Notifications (all roles)

Status: built (22 Dec 2026), from the Notification parts
- The bell sits between the theme icon and the profile, with a red dot while anything is unread. Below 375 wide the bar's logo shows only the bag, so it fits.
- Panel: 400 wide (never wider than the screen less 40), title "Notifications", "Mark all as read" while something is unread. Unread: `bg-card`, a dot, bold. Read: plain. Time under each: "2 hours ago", "Yesterday", "6 days ago". Opening one marks it read and goes to its page.
- Empty: the dashed bag, "Nothing new yet", "Updates will show up here."

### Requests (Admin)

Status: built (22 Dec 2026)
Route: `/admin/requests`
Uses: Admin list pages, Popup, Dashboard field, Tags, Toast

**Page head:** "Requests", then "Every pickup, from every customer." No button.

**Filters:** Search by request number or customer name. Status: All and every status. Payment: All and every payment status. Sort by: Newest, Oldest. Mobile: Search, then Status and Payment, then Sort by. md: Search (two columns wide), Status, Payment, then Sort by full width. xl: all four in a row. Six a page.

**Row:** number · customer · "Payment: unpaid" | pickup date · kg (weighed once collected, the guesses before) | status tag | "Review" for Requested, "Open" for every other.

**Request popup:** one popup, changed by status
- Requested: title "Review BG-1042", no tags. Customer, Phone number · Pickup address (with the area), Asked for. The kinds, then Estimated price. "Who should collect it?" (active operators only). "Approve and Assign" (main) and "Reject" (stop).
- Approved, Scheduled: title "BG-1038", status and payment tags. Same facts, the date labelled "Pickup date". "Operator" select with theirs picked. "Save Operator" (main, off until a different one is picked) and "Cancel Request" (stop).
- Collected and after: tags, Customer, Operator · Pickup address, Collected. The weighed kinds and Final price, then Recycled and Not recycled once sorted. No buttons.
- Rejected, Cancelled: tags and the facts; a rejected one adds "Why it was turned down" with the reason.

**Reject popup:** "Reject BG-1042?", "Sara will see your reason, so keep it clear and kind.", Reason (text box), "Reject Request" (stop) and "Go Back" (second, back to Review).

**Not drawn, decided in code** (22 Dec 2026)
- Cancel Request asks first, with the customer's cancel popup: "Cancel BG-1038?", "Sara will see it’s cancelled, and the operator loses the job. You can’t undo this.", "Cancel Request" and "Keep It".
- Under the select: "Choose who collects it." when nothing is picked; "Omar Aziz is turned off. Choose someone else." when theirs was turned off; "There’s no active operator. Add one in Operators first." when there's nobody.
- Toasts: approved or moved: "Omar will collect BG-1042 / It’s in their jobs now." . Rejected: "BG-1042 is turned down / Sara will see your reason." Cancelled: "BG-1038 is cancelled / Sara will see it’s cancelled." The request moved on meanwhile: "That didn’t save" with the server's reason, and the list loads again.

### Operator popups (Admin)

Status: changed (20 Dec 2026). Open from `/admin/operators`.
Uses: Dashboard parts, Toast

**Add an operator**
- Full name, Email · Phone number, Temporary password · Photo (optional), full width.
- "Give Leo the password yourself. We don’t email it." 17/25 `muted-foreground`, with the name typed above. Then "Add Operator" (main button).
- Email already has an account: the Email field's error is "Someone already uses this email."
- Added: toast "Leo Grant is added / They can login now." (the design file says "He")

**Operator details**
- Name as the title, then the Active or Inactive tag: height 33, side padding 14, 16 bold.
- Three number cards, 10 gap: Jobs, Completed, Collected. Radius 20, `bg-card`, label 16/20 weight 600 `muted-foreground`, number 34/36 bold.
- Email and Phone number: label 16/22 `muted-foreground`, value 18/25 weight 600.
- Their jobs, one row each with a 1.5px `border` line on top: number 18 bold, customer and date 16 `muted-foreground`, status 18 bold on the right.
- "Edit Details" (main button) and "Turn Off" (stop button).
- Not drawn, built from the same parts: an inactive operator has "Turn On" instead of "Turn Off"; an operator with no jobs has "Delete", which opens the same popup as deleting an area.

**Edit operator** (from Edit Details)
- Title "Edit Omar Aziz". Full name, Email (can’t be changed) · Phone number, Photo (optional). No password. "Save Changes" (main button).
- Not drawn: when there already is a photo, show it with "Change Photo" instead of "Add a photo".

### Admin list pages (Areas, Categories, Operators, Centers, Requests)

Status: new (22 Dec 2026). Read from "Admin / Areas"; the other Admin lists use the same parts.
Uses: Dashboard parts, main and second button, Toast

**Page head with button:** the Page head, with the main button on the right, centred on it, 20 gap. When there isn't room, the button wraps below the words (16 gap), as wide as its text.

**List card** · `bg-background`, 1.5px `border`, radius 24, padding 24 on top and sides, 8 at the bottom
- **Filters:** labels "Search", "Status", "Sort by". Same field as the Dashboard field, but the text starts 18 from the edge. Gap 12. 24 below them.
  - md and xl: one row, three equal columns.
  - mobile: Search full width, then Status and Sort by side by side.
- **Row:** 1px `border` line on top, padding 16 top and bottom, gap 14.
  - First column: name 18/24 bold `foreground`, then two lines 17/23 weight 500 `muted-foreground`, 3 apart.
  - Second column: two lines 17/23 weight 500, the first `foreground`, the second `muted-foreground`, 3 apart.
  - Then the tag, right-aligned, then "Edit": 16/24 bold, underlined, `foreground`.
  - md and xl: everything in one row, the first column takes the free space.
  - mobile: the first column full width, then the second column with the tag on its right, then Edit below, all 10 apart.
- **Count line:** 1px `border` line on top, padding 16 top, 12 bottom. "1 to 5 of 5" 17/24 weight 500 `muted-foreground`. The design has page buttons, hidden while everything fits on one page; not built until a list needs them.

**Tags in lists:** height 33, side padding 14, 16 bold, fully round.
- Active: `success` with `success-foreground`. Inactive: `secondary` with `secondary-foreground`.

**Nothing found** (filters match nothing) · centred, padding 40 top and bottom, 14 between items
- "Nothing matches that", League Spartan 32/34 bold. A line 19/28 weight 500 `muted-foreground`. "Clear Filters" (second button).

**Loading:** skeletons in `card`: the page head, then the list card with a filter bar and six rows (two lines on the left, a tag on the right).

### Areas (Admin)

Status: new (22 Dec 2026)
Route: `/admin/areas`
Uses: Admin list pages, Popup, Dashboard field, Toast

**Page head:** "Areas", then "Where we collect. Customers can only pick active areas." Button: "Add Area".

**Filters:** Search by name. Status: All, Active, Inactive. Sort by: Name (A to Z), Most requests.

**Row:** name · city · short description | "318 requests" · "2,590 kg" (an unused area says "Never used" · "0 kg") | Active or Inactive tag | Edit.

**Add or edit popup** (Popup from Dashboard parts)
- Fields, the same in all three: Area name, City or district · Short description, full width · Status, full width.
- Short description is a text box: height 104, padding 15 by 18, text 18/26 weight 600. Status is a select: Active, Inactive.
- **Add:** title "Add an area". One button: "Add Area" (main).
- **Edit, never used:** title "Edit Harbor" with the area's name. "Save Changes" (main) and "Delete Area" (stop).
- **Edit, in use:** title "Edit North Side". Between the fields and the button, a note 17/25 weight 500 `muted-foreground`: "318 requests use this area, so it can’t be deleted. Set it to Inactive to stop new ones." (the area's own request count). One button: "Save Changes" (main), no Delete Area.

**Delete popup** · the Popup, 18 between items
- Title "Delete Harbor?". Text 19/28 weight 500 `muted-foreground`: "Nobody has used this area yet, so it’s safe to delete. You can’t undo this."
- "Delete Area" (stop button) and "Keep It" (second button).

**Toasts**
All Done toasts, no Undo.
- Added as Active: "Harbor is added / Customers can pick it now."
- Added as Inactive: "Harbor is added / It stays hidden until you turn it on."
- Saved: "Harbor is updated / Your changes are saved."
- Deleted: "Harbor is deleted / Customers can’t pick it any more."
- Not saved: "That didn’t save / Your changes are still here." with "Try Again" (the Everyone toast).

### Request Pickup (Customer)

Status: built (22 Dec 2026)
Route: `/dashboard/request-pickup`
Uses: Dashboard parts, main and second button, Toast

**Page head:** "Request a pickup", then "Tell us what you have and when to come."

**Columns:** the three steps, 20 apart; at xl the summary card sits on the right, 320 wide, 20 gap. Below xl it goes under the steps.

**Step card** · `bg-background`, 1.5px `border`, radius 24, padding 24, 20 between items
- Head: 38 circle `bg-primary`, number 18/22 bold `primary-foreground`, 14 gap, title League Spartan 28/30 bold -2% (`step-title`).

**1. "What are you throwing away?"** · cards 10 apart: 2 columns on mobile, 4 from md
- Card: radius 18, `bg-card`. Picture 136 high on `picture`, the category image 120 by 124. Name 18/24 bold, then "$0.50 per kg" 16/22 weight 500 `muted-foreground`, padding 12 top, 14 sides and bottom, 2 between.
- Picked: a 3px `foreground` line around it, and a 28 tick circle in `foreground` with a `background` tick, 12 from the top and 10 from the right.

**2. "About how much?"** · "A guess is fine. We weigh it when we collect it." 18/26 weight 500 `muted-foreground`
- One row per picked kind: "Plastic, in kg" · Photo (optional) · Description (optional), 12 gap. Mobile from 375: weight and photo side by side, the description full width below; under 375 one column.
- Nothing picked yet (not drawn): the line reads "Pick what you’re throwing away first, then guess how much of each."
- The photo uploads to imgbb as soon as it is picked, with the Busy toast, then shows its file name.

**3. "Where and when?"** · 2 columns from md, 12 gap
- Pickup address (filled in from the profile) · Area · Pickup date · Time · "Anything we should know? (optional)", a text box 104 high, full width.
- Area, date and time are selects with a placeholder until picked: "Choose your area", "Choose a day" (tomorrow and the 13 days after), "Choose a time" (8 am to 10 am, 10 am to 12 pm, 12 pm to 2 pm, 2 pm to 4 pm, 4 pm to 6 pm).

**Summary card "Check your request"** · `bg-card`, radius 24, padding 24, 16 between items; at xl it stays in view while the steps scroll
- Pickup address (with the area) and When: label 16/22 weight 500 `muted-foreground`, value 18/25 weight 600, 2 apart. "Not chosen yet" until filled in.
- One line per picked kind, 1px `border` line on top, padding 12: name 18/24 bold, "4 kg at $0.50 per kg" 16/22 `muted-foreground`, price 18/24 bold on the right. A weight that isn't a number yet reads "How many kg?".
- "Estimated price" 18/24 bold and the total League Spartan 38/40 bold (`summary-total`), under a 1px `foreground` line, 14 above.
- "You only pay after we’ve weighed it, so the final price may change." 16/23 `muted-foreground`, then "Send Request" (main button) full width, off while a photo uploads.

**Checks** (shown together on Send Request, the first wrong field gets the focus): "Pick at least one kind of waste." · "Guess the weight in kg." / "Write it as a number, like 4 or 2.5." / "For more than 500 kg, please call us." · "Enter the pickup address." · "Choose your area." · "Choose a day." · "Choose a time."

**Sent popup "It’s in the bag"** · the Popup box without its title row, padding 36 top, 28 sides, 32 bottom, 18 between items, centred
- The bag with a tick, 148 by 178, `primary` with a `primary-foreground` tick. Title League Spartan 44/46 extrabold -4% (`sent-title`). "Your request number is BG-1042. We’ll tell you as soon as it’s approved." 19/28 weight 500 `muted-foreground`.
- "See My Request" (main) and "Go to Overview" (second), 12 apart. Closing it empties the form.
- Not sent: toast "That didn’t send" with the server's reason, or "Your request is still here." with "Try Again".

**Can’t be used (not drawn):** the server down card ("We can’t take requests right now"), and the empty card when no category or no area is active.

### My Requests (Customer)

Status: built (22 Dec 2026)
Route: `/dashboard/requests`
Uses: Admin list pages, Tags, main button

**Page head with button:** "My requests", then "Every pickup you’ve asked for." Button: "Request Pickup", to `/dashboard/request-pickup`.

**Filters:** Search by request number. Status: All, then the nine statuses in the order a request moves. Sort by: Newest, Oldest (by the day it was sent).

**Row:** request number · the kinds of waste, joined with commas | the day it was sent · weight ("6 kg": the weighed kg once collected, until then the guesses added up) | status tag | "View Details", to `/dashboard/requests/[id]`. Column widths from md: 110, 166, 96.

**Count line with page buttons** · 6 rows a page; the buttons only show when there is more than one page
- Row with the count on the left and the buttons on the right, 12 gap, wraps when there isn’t room.
- Page: 40 circle, 17 bold; the open page `bg-primary text-primary-foreground`. "Next" 17 bold, underlined, padding 8 left and 4 right. 8 between them.
- Not drawn: "Previous", Next’s style mirrored, on every page after the first.

**No requests yet** · takes the list card’s place, and the page head has no button
- `bg-card`, radius 24, padding 56 top and bottom, 24 sides, 16 between items, centred.
- The dashed empty bag, 240 by 240. "No requests yet" League Spartan 36/38 bold (`empty-title`). "Ask for a pickup and it will show up here." 19/28 weight 500 `muted-foreground`. "Request Pickup" (main button).

**Didn’t load (not drawn):** the list card with "We couldn’t load your requests / Check your connection and try again." and "Try Again".

### Request Details (Customer)

Status: built (22 Dec 2026), the Pay button with Payments. Read from "Customer / Request details" (can cancel, ready to pay, completed, rejected, cancelled, cancelled with no date, loading, not found, didn’t load, toasts) and "Customer / Popups".
Route: `/dashboard/requests/[id]`
Uses: Dashboard parts, Page head with button, Tags, Popup, main, second and stop buttons, Toast

**Page head with button:** the request number as the heading, then "Glass, requested on 15 Dec 2026" (the kinds of waste with "and" before the last and commas before that: "Plastic and Metal", "Plastic, Paper and Glass". Names as the categories spell them; the design's "metal" and "Plastic, Paper" are drawn wrong). The button depends on the status:
- `REQUESTED`, `APPROVED`, `SCHEDULED`: "Cancel Request" (second button), opens the cancel popup.
- `AWAITING_PAYMENT`: "Pay $4.30" (main button) with the final price.
- `REJECTED`, `CANCELLED`: "Request Again" (second button), to `/dashboard/request-pickup`.
- Any other status: no button.

**Tags:** the status tag, then the payment tag, 10 apart, 24 below the head. Payment tags, the same shape as status tags: Unpaid `secondary`, Pending `sun`, Paid `success`, Failed `destructive-soft` with `destructive`. A cancelled request keeps its "Unpaid" tag.

**"Date was set"** below means the Operator has set a date: the request reached `SCHEDULED`. The note on the page, the cancel popup and the toasts all change with it.

**Columns:** 20 apart. At xl the cards on the left take the free space and Progress sits on the right, 300 wide. Below xl, Progress goes under the cards, full width. Cards 20 apart.

**Card** · `bg-background`, 1.5px `border`, radius 24, padding 24. Heading League Spartan 28/30 bold -2% (`step-title`).

**"Why we said no"** (only when `REJECTED`, first card) · `bg-destructive-soft`, no border, 10 between items. Heading and the Admin's reason (18/27 weight 500) both `destructive`.

**"You cancelled this pickup"** (only when `CANCELLED`, first card) · `bg-card`, no border, 10 between items. Heading `foreground`, text 18/27 weight 500 `muted-foreground`:
- Date was set: "We won’t come on 19 Dec, and there’s nothing to pay."
- No date: "We won’t come for this one, and there’s nothing to pay."

**"Weight and price"** · 14 between the heading and the lines
- One line per kind: 1px `border` line on top, padding 12 top and bottom, 12 gap. Name 18/24 bold, then 2 below a line 16/22 weight 500 `muted-foreground`; the price 18/24 bold on the right.
  - Not weighed yet: "You guessed 4 kg, at $0.30 per kg." and the estimated price.
  - Weighed: "You guessed 9 kg. We weighed 10 kg, at $0.40 per kg." and the final price.
- Weighed only: one more line, "Estimated price" with "From your guess" and the estimated total.
- Total: 1px `foreground` line on top, padding 14 top. "Estimated price", or "Final price" once weighed, 18/24 bold; the amount League Spartan 38/40 bold (`summary-total`) on the right.

**"Pickup"** · 18 below the heading; four facts, 2 columns from md, 1 on mobile, gap 20 across and 16 down
- Each fact: label 16/22 weight 500 `muted-foreground`, value 18/25 weight 600, 2 apart (the summary card's style).
- "Pickup address": the address and the area: "22 Park Street, North Side".
- Date: "Pickup date" once the date was set; "Was planned for" when cancelled after that; "You asked for" before it, when rejected, and when cancelled before it. Value "19 Dec 2026, 10 am to 12 pm".
- "Your operator": "Omar Aziz, +00 000 000 106", or "Nobody yet". When cancelled, the name only: "Omar Aziz".
- Note: "Operator’s note" once the Operator has written one, otherwise "Your note" with the customer's own. With neither, "Your note" says "None".

**"What got recycled"** (not when `REJECTED` or `CANCELLED`) · 12 below the heading
- Before sorting: "You’ll see this here once your waste is sorted." 18/26 weight 500 `muted-foreground`.
- Sorted: two lines in the "Weight and price" line style: "Recycled" · "Paper, at City Paper Mill" (the kinds and the center) · "9 kg", and "Not recycled" · the Operator's reason · "1 kg".

**"Progress"** · `bg-card`, no border, radius 24, padding 24, 16 between items
- One step per status in the order a request moves. `REJECTED` and `CANCELLED` show only the steps that happened, then Rejected or Cancelled, and no Next steps.
- Step: 28 circle, 14 gap, then the title 18/24 and, 2 down, a line 16/22 weight 500 `muted-foreground`.
  - Done: circle `success` with a `success-foreground` tick (line 2.6). Title bold. Line: the day it happened.
  - Now (the request's status): circle `sun` with a 10 dot in `sun-foreground`. Title bold. Line: "We’ll come on 19 Dec" when `SCHEDULED`, the day it happened when `REJECTED` or `CANCELLED`, otherwise "Now".
  - Next: 2.5px `border` circle, title weight 600 `muted-foreground`, no line.
- `COMPLETED` is all Done.

**Cancel popup** · the Popup, 18 between items
- Title "Cancel BG-1038?". Text 19/28 weight 500 `muted-foreground`:
  - Date was set: "We won’t come on 19 Dec. You can always ask for a new pickup."
  - No date: "We won’t come for this one. You can always ask for a new pickup."
- "Cancel Request" (stop button) and "Keep It" (second button), 12 apart.

**Toasts** · the Toast parts, 400 wide
- Cancelled (Done, no Undo): "BG-1038 is cancelled" / "We won’t come on 19 Dec." or, no date, "We won’t come for this one."
- Didn’t cancel (Problem, with "Try Again"): "That didn’t cancel" / "We’re still coming on 19 Dec." or, no date, "Your request is still open."
- Too late (Problem, no Try Again), when the server says it has been collected: "It’s too late to cancel" / "We’ve already collected BG-1038."
- Pay button (Problem, with "Try Again" when the server didn't answer; the server's reason otherwise): "The payment page didn’t open" / "You haven’t been charged." While it waits the button says "Opening Stripe…" with a spinner.
- Back from Stripe after a declined card (Problem, not drawn): "Your card was declined" / "You haven’t been charged. Try again, or use another card." The payment tag turns Failed.
- Back from Stripe without trying (News, not drawn): "You haven’t paid yet" / "Nothing was charged. Pay when you’re ready."
- **Smallest price** (not drawn): when the weighed kg come to less than $0.50, a line before the guess: "Smallest price" · "Every pickup costs at least $0.50" · "+$0.30". The same line in the Operator's step 3 and the Admin's request popup.

**Loading** · no words, only `card` blocks in the page's own layout
- Head: a 220 by 44 block, 14 below it a 280 by 20 block (radius 12); on the right a 180 by 60 button block (fully round). Below md the button block goes under, 16 apart.
- Two tag blocks, 105 and 81 by 33, 10 apart.
- Columns as above: three card blocks 224, 213 and 118 high, 20 apart, then the Progress block, 300 by 446 at xl and full width below. Radius 24.

**Not found** (a wrong id, or someone else's request) · no page head; one card in its place
- `bg-card`, radius 24, padding 56 top and bottom, 24 sides, 16 between items, centred, the "No requests yet" card's style.
- The dashed empty bag, 240 by 240. "We can’t find that request" League Spartan 36/38 bold (`empty-title`). "The link may be old, or the number may have a typing mistake." 19/28 weight 500 `muted-foreground`. "Go to My Requests" (main button), to `/dashboard/requests`.

**Didn’t load** (the server didn’t answer) · the same card
- The server down bag (filled, with "!"), 240 by 240. "We can’t load this request". "Our server isn’t answering. It’s nothing you did. Please try again in a few minutes."
- "Try Again" (main button) and "Go to My Requests" (second button), 16 apart, 12 apart when they wrap.

### Customer overview

Status: built (22 Dec 2026), from "Customer / Overview"
Route: `/dashboard`
Uses: Page head with button, the Operator overview's banner, number cards and ring, Tags

- Head "Hi Sara", "Here’s what’s happening with your waste.", "Request Pickup" to Request Pickup.
- **Banner** (only when a request waits for payment, the oldest one): "BG-1031 is ready to pay", "We weighed your bags at 8 kg. The final price is $4.30.", "Pay Now" opens Stripe like Request Details' Pay button ("Opening Stripe…" while it waits).
- **Number cards:** Total requests, Pending requests (Requested or Approved), Scheduled pickups, Completed pickups, Waste collected, Total paid (verified payments only).
- **Recent requests** (five, newest first, cancelled too; "See all" to My Requests; each row opens the request): number · kinds | day sent · kg | tag. Below 375 the tag drops under the number instead of breaking it.
- **Request status:** the ring with the number of requests in the middle; only the statuses they have, in the order a request moves, each in its tag family's chart colour (`chart` in `lib/status.ts`): Requested `chart-2`, Approved/Scheduled/Collected `chart-3`, Awaiting payment `chart-4`, Paid/Completed `chart-1`, Rejected/Cancelled `chart-5`. Side by side from xl, the list two thirds.
- None yet (not drawn): zeros, "No requests yet. Ask for a pickup and it shows up here.", and an empty ring. Loading: six card skeletons. Didn't load: "We couldn’t load your numbers" with Try Again.
- Every overview's number cards are one a row below 375 (`xs`), so "$26.90" never splits.

### Operator overview

Status: built (22 Dec 2026), from "Operator / Overview"
Route: `/operator/dashboard`
Uses: Page head with button, Admin overview's banner, number cards and chart cards, Tags

- Head "Hi Omar", "Here are your jobs and how much you’ve collected.", "See My Jobs" to My Jobs.
- **Banner** (only when jobs wait for a date): "3 new jobs need a pickup date", "Pick a day and time so your customers know when you’re coming.", "Set Dates" opens My Jobs on Approved (`?status=APPROVED`). The Admin banner's sizes and colours.
- **Number cards:** Assigned requests (all but cancelled), New requests (Approved), Scheduled pickups, Collected requests (collected, not completed yet), Completed requests, Waste collected. Two a row on phones, three from md.
- **Pickups each month** and **Kilograms each month**, by the day each was collected: the Admin's month bars, side by side from md.
- **Latest jobs** (five, "See all" to My Jobs; each row opens the job): number, "name, address" · pickup date · kg · tag. **Waste by type:** the Admin's ring, its legend under the ring at xl where the card is a third wide. Side by side from xl, the list two thirds.
- Loading: six card skeletons and two chart skeletons. Didn't load: "We couldn’t load the numbers" with Try Again.

### My Jobs (Operator)

Status: built (22 Dec 2026)
Route: `/operator/requests`
Uses: Admin list pages, Tags, page buttons

- Head "My jobs", "The pickups you’ve been given."
- Filters: Search by request number or customer name. Status: All, then Approved to Completed and Cancelled (an operator never sees Requested or Rejected). Sort by: Newest, Oldest and, not drawn, Pickup date (soonest first). Six a page.
- Row: number · "name, address" · the kinds | pickup date · kg (weighed once collected, the guesses before) | tag | "View Details". My Requests' row widths.
- None yet (not drawn): "No jobs yet / When the Admin gives you a pickup, it shows up here." Didn't load: "We couldn’t load your jobs" with Try Again.

### Job details (Operator)

Status: built (22 Dec 2026), from "Operator / Job details, set the date" and "…, weigh it"; the later statuses are built from the same parts
Route: `/operator/requests/[id]`
Uses: Request Details' columns, Pickup facts, Progress, loading and message cards; Dashboard field, Photo box, Tags, Toast

- Head: the number, then "Nadia Das, plastic and glass, about 7.5 kg" (the weighed kg, without "about", once collected). Only the status tag.
- **Pickup:** Pickup address · "They asked for", "Pickup date, set by you" once scheduled, "Collected on" once weighed · Phone number ("Not given") · Their note ("None"). Adds "Your note" once written, and "See the pickup photo" (opens imgbb) when there is one.
- **Step cards:** the Request Details card, title `step-title` "1. Set the pickup date", "2. Weigh the waste", "3. Final price", "4. Sort the waste". The step to do now has a 2px `foreground` line and 18 between items; the others 1.5px `border` and 12. A step that can't start yet shows only its title and a line: "This opens once the date is set.", "This opens once Nadia has paid."
- **Approved:** Pickup date (today and the 14 days after; the customer's day when it's still in the list, else "Choose a day") · Time · "Save Date". Then step 2 closed.
- **Scheduled:** step 2: one field per kind "Glass, in kg (they guessed 4)" · Collected on (today and the 13 days before) · Photo of the pickup (optional) · Notes (optional), 2 columns from md, "Save Weight". Step 3 shows the price as the weights are typed ("How many kg?" and "–" until a weight is a number) with "Save the weight first, then confirm the price."
- **Collected:** step 2 stays, filled in, with Save Weight as the second button; step 3 is the one to do: "Worked out from the weight and the price when they asked. It can’t be changed by hand." and "Confirm Price". A weight changed but not saved turns Confirm Price off: "You changed a weight. Save it first, then confirm the price."
- **Awaiting payment, Paid, Completed:** step 3 shows the server's price, then "Waiting for Nadia to pay. You’ll sort it after that." or "Nadia paid this on 21 Dec 2026." Paid: step 4 is the Recycling page's form. Completed: the customer's "What got recycled" card.
- **Cancelled:** "This job was cancelled", "You don’t need to go. It stays here so you can see what happened.", in the customer's cancelled card style, then Pickup.
- Progress: the customer's, the line under the current step says what's next: "Set a date next", the date when scheduled, "Confirm the price next", "Waiting for them to pay", "Sort it next".
- Weight checks (after Save Weight, the first wrong one gets the focus): "Write the weight in kg." · "Write it as a number, like 4 or 2.5." · "More than 1000 kg? Check it again." No day: "Choose a day."
- Toasts: "BG-1047 is scheduled / Nadia will see you’re coming on 21 Dec." · "BG-1038 is weighed / Check the final price, then confirm it." · "BG-1038 is ready to pay / Sara can pay $1.50 now." · "That didn’t save" with the server's reason (the job moved on: it loads again), or "Nothing has changed yet." with Try Again.
- Loading, not found ("We can’t find that job", "Go to My Jobs") and didn't load ("We can’t load this job"): Request Details' own.

### Recycling (Operator)

Status: built (22 Dec 2026), from "Operator / Recycling"
Route: `/operator/recycling`
Uses: Dashboard field, Dashboard select, main and second button, Admin list rows, Toast

- Head "Recycling", "Sort the paid jobs and note what got recycled."
- **Sorting card** (`bg-background`, 1.5px `border`, radius 24, padding 24, 20 between items): "BG-1029, Paul Moreau" (`step-title`) with the Pending tag (`sun`), 12 gap. The oldest paid job, or the one picked with Sort.
- **One card per kind:** `bg-card`, radius 18, padding 20, 14 between items. "Plastic, 12 kg" 20/26 bold. Recycled, kg · Not recycled, kg · Center (optional) · Notes: one column on mobile; three from md with Notes across; four at xl, Center and Notes wider. The check line 17 semibold: "10 kg + 2 kg = 12 kg. That adds up." (`muted-foreground`), "7 kg + 3 kg = 10 kg. It should be 8 kg." (`destructive`, and Not recycled gets the red border), "Write both weights. They should add up to 12 kg." before both are numbers. Something not recycled with no note adds " Say in the notes why some wasn’t recycled."
- Center: "No center" and the active centers.
- "Mark as Completed" (main, off until every kind adds up) and "Save" (second), 12 apart; stacked on phones.
- **Other paid jobs:** the list card with My Jobs' rows: number · name · kinds | day collected · kg | Pending or Processed (`success`) | "Sort" (puts it in the sorting card) or "Open" (the job). Six a page. Titled "Paid jobs" when nothing waits.
- Nothing waits but some are done: the sorting card says "Everything is sorted / New paid jobs will show up here." Nothing paid at all: the dashed bag card, "Nothing to sort yet", "Once a customer pays for a pickup, it shows up here so you can note what got recycled."
- Toasts: "Your sorting is saved / Finish it and mark it as completed when it all adds up." · "BG-1029 is completed / Paul can see what got recycled."

### Payments (Customer)

Status: built (22 Dec 2026), from "Customer / Payments" and "Customer / Popups" (payment details)
Route: `/dashboard/payments`
Uses: Admin list pages, page buttons, payment tags, Popup, main button

- Head "Your payments", "What you’ve paid, and what for."
- Filters: Search by request number. Status: All, Paid, Failed. Sort by: Newest, Oldest. Six a page. Below 375 the two selects stack under Search (`xs`), so they don't squeeze to one letter at 280.
- Row: number · Stripe's transaction id (`pi_…`, may break anywhere) · card ("Visa card") | day paid (or tried) · amount | payment tag | "View Details". My Requests' row widths.
- **Payment popup:** "Payment for BG-1024", the tag, four facts in the Pickup card's style, two columns from md: Transaction · Paid on ("6 Dec 2026, 9:14 am") · Paid with · For ("12 kg of plastic and 13 kg of glass"); a declined one says "Tried on", "Tried with". Then "Amount" with the `summary-total` price on a `foreground` line, and "See the Request" (main).
- None yet (not drawn): the dashed bag card, "No payments yet", "Once we’ve weighed a pickup, you pay for it from the request, and it shows up here.", "See My Requests". Didn't load: "We couldn’t load your payments" with Try Again. Loading: the list skeleton.

### Payment result (Customer)

Status: built (22 Dec 2026), not drawn; from the "We can’t find that request" card's parts
Route: `/dashboard/payments/result?session_id=…`, where Stripe sends the customer after paying

- One `bg-card` message card, no page head, in the Not found card's sizes. The picture sits in a 240 box.
- Checking: a 96 spinner in `primary`, "Checking your payment", "We’re asking Stripe how it went. This takes a few seconds."
- Paid: the full bag with a tick (`PaidBag`), "BG-1031 is paid", "$4.30 with your Visa card. Thank you! We’ll sort your waste next and show you what got recycled." "See the Request" (main), "See Payments" (second).
- Not through yet: "Your payment hasn’t come through yet" with "Check Again". Didn't go through: "This payment didn’t go through", "You haven’t been charged. You can pay again from your request.", "Go to My Request". Already paid (refunded): "BG-1031 was already paid". Not found: "We can’t find that payment", "Go to Payments". Server down: the server down bag, "We can’t check your payment", Try Again.

## 6. Adding a page

New sections come from the design chat, which reads FigCraft directly. Paste them into section 5 in this shape:

```md
### Page name
Status: new | changed (date)
Uses: shared parts from section 4

**Section name** · background token, padding
- Layout at mobile / md / xl: columns, gaps, widths
- Text: size/line, weight, token
- States: hover, empty, loading, error
- Exact wording
```

Then add a line here.

| Date | Change |
|---|---|
| 17 Dec 2026 | First version: all public pages, auth, errors, legal, AI chat |
| 17 Dec 2026 | Navbar: underline on hover and on the current page (dh1, in code) |
| 18 Dec 2026 | Footer: mobile 2x2 columns sized to their content so the email fits at 320; md columns spread across the full width (dh1, in code) |
| 18 Dec 2026 | What we take: picture area uses `picture` (light in both themes) instead of `secondary`, because category images are uploads (dh1, in code) |
| 22 Dec 2026 | Payments: list, payment popup, Pay button, result page, back-from-Stripe toasts, News toast (`toast.info`), Smallest price line (dh1: real Stripe ids, $0.50 minimum) |
| 19 Dec 2026 | Services: server down and no active category |
| 20 Dec 2026 | Login and Register: toasts and field messages instead of notices, so the form never moves (dh1, in code) |
| 19 Dec 2026 | Fields: space for the error message is always there, and messages are shorter (dh1, in code) |
| 20 Dec 2026 | Dashboard parts, Profile for all three roles, and the operator popups. Turn On, Delete and the existing photo in the edit popup are not drawn |
| 20 Dec 2026 | Dashboard layout: sidebar stays in view while scrolling (in code) |
| 22 Dec 2026 | Request Details for customers: every state, the cancel popup and the toasts |
| 22 Dec 2026 | Operators (Admin): buttons, job rows, toasts and the delete popup decided in code |
| 22 Dec 2026 | Requests (Admin): the cancel popup, select notes and toasts decided in code |
| 22 Dec 2026 | Admin overview, Categories, Recycling Centers and the notification bell built; the category popup's three extra fields and the toasts decided in code |
| 22 Dec 2026 | Operator overview, My Jobs, Job details and Recycling built; the later job statuses, the empty and error states, the checks and the toasts decided in code |
