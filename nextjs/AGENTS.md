# AGENTS.md: IT support website template (Next.js)

Next.js App Router project, TypeScript, static export (`npm run build` writes `out/`). The page is `app/page.tsx`; each section is a component in `components/sections/`; the CSS is in `styles/`, imported by `app/globals.css` in a fixed order (the order is the cascade: keep it). Run `npm run build` after every change: it type-checks and must pass.

## Keep
- Every `id`, `className`, `data-8b-section`, `data-8b-motion`, `data-8b-items`, `data-8b-split`, `data-8b-enter` and `data-8b-fixed`: the CSS and the motion kit read them.
- The motion switch in `app/layout.tsx` and `components/Motion.tsx` (starts `lib/motion/kit.js` and `lib/motion/scenes.js` once, after hydration).
- The motion kit edits the DOM: `is-in` classes on revealed elements, letter spans in `data-8b-split` text, `--i` on `data-8b-items` children. Do not move such elements into components whose state changes their text or className.
- Selectors the scene scripts use: `.inv-item` (inventory), `.off-stage` `.off-grid` `.off-frame` (offices), `.sec-panel` `.sec-list` (security), `.person` `.person-text` (team).
- The interactive parts are React state, not scripts: the menu in `components/sections/Nav.tsx` (`.nav__menu`, `#nav-overlay`, `.nav__close`; the header gets `is-away` and `is-compact` on scroll), the slider in `components/ui/PlansCard.tsx`, the form in `components/ui/ContactForm.tsx`. Keep their ids and class names.
- The price card computes the total from the `RATE` constant in `PlansCard.tsx`: change it, the visible £42 and `data-rate`, and the slider's min and max if your range differs. The total is always shown in pounds (currency GBP in that file), so change the formatter for another currency.
- The phone number in the phone-line section has `--len: 13` in its style, the length of the number text including spaces: keep a value of the same length or update it, because it sizes the number to fill the width.
- The wordmark is split into a bold "Quiet" and a regular "systems." in the nav, the overlay and the footer; keep the same two-part structure when you rename.
- The cut-corner cards, the portrait frames and the ring behind the contact section are CSS and SVG: recolour them through the CSS variables in `styles/`.
- The team holds exactly five people (`data-8b-fixed="5"`): on wide screens the name rows and portrait openings are CSS rules per position, so another count needs those rules changed.
- Colours and fonts are variables in the tokens file in `styles/`; body text needs 4.5:1 contrast. With reduced motion the page must read in full.
- Keep `generator` in the metadata and the "Design: 8B" footer link unless the site owner asks to remove it.

## Replace
- `data-8b-placeholder` (og-image, favicon, phone, email, form): real value in, attribute out; no value, remove it.
- Book a free audit buttons (header, menu overlay, first screen, phone line, price card) and the Check our office button in security: now `#contact`; owner's target: a booking page URL (Calendly, Cal.com), or keep the form.
- See the offices we look after link in the first screen: now `#offices`; keep it as an anchor.
- The phone number in the phone-line section and the `tel:` links in contact and the footer: the demo number; owner's target: their own number in the link and the text.
- The audit form (`components/ui/ContactForm.tsx`, fields `name`, `company`, `contact`, `size`, `message`) sends nothing: it validates, shows the thank-you line and resets. Post `new FormData(form)` to the owner's service (Formspree or similar) in the submit handler, or delete the form.
- The name Quiet Systems (any letter case), the favicon `app/icon.svg`, title, description and Open Graph tags in `app/layout.tsx`.
- Photos (10, Unsplash: offices 5, team 5): `src`, `width`/`height` to the ratio, `alt`, CREDITS.md.

## Ask the owner for
All demo text, never to be invented:
- Founding year: "since 2014" and "with us for two years" (footer, cases).
- Size claims: "Sixty offices call us", "Five people", "one of five engineers", "each engineer looks after the same dozen offices", offices of 3 to 60 people.
- Prices: £42 per person per month, the slider range of 3 to 60 people, "No contract, 30 days' notice", "Hardware at cost, never marked up".
- Service promises: a person picks up within two minutes, weekdays 8:00 to 18:00, a laptop in place on someone's first morning, access closed within the hour they leave, backups restored once a month, phishing drills twice a year, someone with you by nine on Monday for a laptop that fails on a Saturday.
- Coverage: "anywhere within an hour of Nottingham", "about a third of our offices are mostly Mac", Microsoft 365 or Google Workspace.
- Audit offer: a morning in the office, a one-page list the client keeps, a call back within one working day.
- Client list: five invented offices with sizes and places, and the change line of each (offices).
- Before and after notes: Hollis Dental, Fairlight Architects and Loaf & Larder (cases).
- People: Rob Stanton (founder), Hannah Price, Joel Mensah, Leila Haddad, Tomasz Wilk with their roles; the portraits are stock photos.
- Security claims: two-step sign-in, a password manager, encrypted laptops, tested backups, phishing drills.
- Hours and place: Monday to Friday 8:00 to 18:00, alerts on call around the clock, "1 Example Street, Hockley, Nottingham NG1 0ZZ".
- Footer: "Quiet Systems Ltd, registered in England and Wales": the legal name and registration country.

## Known limits
- The audit form sends nothing.
- The headings, hairlines and the price card are revealed once they reach the screen, so a very fast scroll past them shows them half-open for a moment.
- The offices section holds its photo stage in place (CSS sticky) for about 0.9 of a screen on wide screens, and the team section holds a portrait beside five tall name rows, which feels long on a short laptop screen.
- Without CSS scroll-driven animation support (Firefox today) or with reduced motion, the scroll motion and the smooth wheel are off and every section shows its finished layout.
- The nav hide-on-scroll and the hover effects keep running with reduced motion.

## Check
`npm run build` passes; 375 and 1440 px; reduced motion on; Firefox shows the finished static layout; console clean (no hydration warnings in `npm run dev`).

## Tailwind CSS

- Tailwind CSS v4 is installed. The template's own CSS stays in `styles/`; use Tailwind classes for new parts and changes.
- This design's colours as Tailwind names, for `bg-`, `text-`, `border-` and the rest: `surface` #e3e3e7, `primary` or `on-surface` #24262c, `surface-card` #f2f2f5, `secondary` #595b63, `tertiary` #ca350d, `neutral` #c2c3ca, `on-dark-muted` #a7a9b1, `template-8` #81838b. Fonts: `font-asta-sans`; `font-sans` is the body font. They are defined in `styles/tailwind-theme.css`. Use them instead of Tailwind's stock colours (`blue-500` and so on), so new parts match the page.
- Keep the first lines of `app/globals.css` (`@layer theme, base, template, components, utilities;` and the Tailwind imports). They put the template before Tailwind's utilities, so a Tailwind class always wins over the template's rules. Without them, classes lose wherever the template sets the same property.
- Tailwind's Preflight reset is off on purpose: the page relies on browser defaults in places (link underlines, heading sizes, button padding), and Preflight would change them. So new elements start with browser defaults too: set what you need with classes (`font-normal`, `no-underline`, `border-0`, `p-0`, `list-none`). Do not switch Preflight on.
- New CSS for the template's own classes goes inside `@layer template.sections { ... }`, not unlayered: unlayered CSS beats every Tailwind class.

## UI components

- Build new buttons, links, form fields, panels and badges from the template's own classes, as the existing ones are (the buttons in `components/sections/Inventory.tsx`, for example). They carry the page's hover motion and focus styles, which a UI kit's components do not have:
  - buttons: `.m-btn`, `.m-btn-2`, `.m-btn-3` (inside: `.m-btn__dot`, `.m-btn-2__arrow`);
  - icon buttons: `.m-icon-btn`;
  - text links: `.m-link`;
  - form fields: `.m-field` (inside: `.m-field__input`).
- A UI kit such as shadcn/ui, if your builder adds one, is for what the template does not have: dialogs, menus, tabs, date pickers, toasts. Its colour names (`background`, `foreground`, `primary`, `muted`, `accent`, `border`, `input`, `ring`...) and corner radius already point at this template's palette in `styles/tailwind-theme.css`, and a reset in the same file clears browser defaults inside its components only (they carry `data-slot`). Do not paste a UI kit's own colour variables over them.
