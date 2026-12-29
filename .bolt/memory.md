# Project memory

## Product intent & audience

- **TecSolvr** — digital agency offering web development, digital marketing, and in-house POS software (SolvrPOS).
- Marketing site for potential clients (SMBs, retailers, brands seeking digital growth).
- Single long-scroll landing page rebranded from original "Finteezy" fintech template.

## Brand personality & voice

- Modern, premium tech agency; dark, glowing, polished aesthetic.
- Real product/agency copy now in place (replaced Lorem ipsum).
- Uppercase micro-labels (e.g. "DOWNLOAD THE APP" → service/section labels).
- Voice: confident, growth-focused ("Digital Growth, Engineered For You").

## Visual design & UX direction

- **Theme:** Dark; near-black navy/indigo background (#05020F → #0A0618).
- **Glows:** Large soft purple radial glows (#6D28D9, ~30–40% opacity, heavily blurred) behind hero visuals and key images; position shifts per section.
- **Signature gradient:** violet (#4C1D95/#6D28D9) → lilac (#8B5CF6) → coral/salmon (#F4846C). Applied to headline keyword(s), navbar "Get a Quote" pill, cards, buttons, scroll-to-top.
- **Headlines:** White, bold, Poppins, large. One–two keywords per heading use gradient text.
- **Body:** 13–14px, white/70.
- **Buttons:** Primary = gradient pill; Secondary = transparent pill, 1px dark-purple border.
- **Cards:** rounded-2xl, 1px purple border (violet/30), lighter dark bg, backdrop blur, hover lift + glow.
- **Typography:** Poppins 400–700.
- **Chrome:** White preloader fades to dark site ("TECSOLVR"); custom purple ring cursor; fixed round gradient scroll-to-top.
- **Animations:** Scroll-triggered fade-up, 3D rotateY card entries, count-up stats, floating notification cards, partner marquee, hover lift-and-glow.
- **Layout:** Container max-width ~1140px; generous py-24 spacing; fully responsive; mobile hamburger; sticky/transparent navbar.
- **Hero visual:** CSS-built POS terminal (order screen, "Charge Card" button) + live sales dashboard (revenue graph, channel breakdown) + floating "Payment received" / "Synced across 3 stores" cards. No credit cards.
- **Photos/avatars:** Stock photo service unavailable; testimonial avatars and blog thumbnails use branded gradient visuals. Swap to real photos later if service returns.

## Decisions, constraints & rationale

- Framework: Next.js. Stack: React + Tailwind + shadcn/ui + Lucide icons.
- Client components use `"use client"` where hooks are needed.
- Avoiding hydration mismatch: no server-only `class`/`style` attributes that differ on client.
- Pexels/Unsplash fetch failed → fallback gradient visuals to avoid broken images.
- Quote-request form implemented with client-side confirmation.
- Build passes cleanly; stale imports cleaned up.

## Open questions & assumptions

- Real stock photos (avatars, blog thumbnails) pending photo service availability.
- Exact partner/client logos are placeholders.
- Pricing tiers (POS Starter, Web & Brand, Growth Marketing, Full Stack Partner) are illustrative; may need real values.
- Dropdown "Solutions" menu items (POS / Web / Marketing) may need dedicated subpages.
- SolvrPOS is referenced as in-house product; deeper product pages or demo booking flow may follow.