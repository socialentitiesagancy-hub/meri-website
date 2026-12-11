# Social Entities redesign: Claude Code prompts (full website)

**I've already put the approved design in your project.** It's at `design-reference/index.html`, with your founder photo and the new map in `design-reference/images/`. You don't need to download anything.

Paste the prompts below into Claude Code in VS Code **one at a time**. After each one, check the result in your browser at the local link from `npm run dev`, then paste the next.

---

## Before you start (2 minutes, in the VS Code terminal)

1. Back up the current site:
   ```
   git add -A && git commit -m "Backup before redesign"
   ```
2. Start the site locally and keep it running:
   ```
   npm run dev
   ```

---

## Prompt 1: Plan (no changes yet)

```
I'm redesigning my whole public website. The approved design is in design-reference/index.html. Open it and study it carefully before doing anything.

How the design file works:
- It's a single-file preview that uses hash links for pages: #home = "/", #services = "/services", #service-<id> = "/services/<id>", #case-studies = "/case-studies", #case-skin-care-clinic = the case study detail page "/case-studies/<slug>", #blog = "/blog", #about = "/about", #contact = "/contact".
- Its images use "images/<file>.jpg". Every one of those files already exists in src/assets/images/, except founder.jpg and world_map_clean.jpg, which are in design-reference/images/.
- The service content inside it comes from my existing serviceDirectory in src/pages/ServiceDetail.tsx.

Rules for the WHOLE redesign (apply to every later prompt too):
- Do NOT change the admin/CRM portal (src/pages/admin, src/components/admin, any /admin routes), the /api folder, Firebase or auth logic, or blog/case-study storage.
- Keep every existing URL and route exactly as it is now.
- Keep my SEO components (Seo.tsx, BrandJsonLd, page titles and descriptions) and the SSR setup (entry-server.tsx) working.
- Reuse my existing data and images. Don't invent clients, numbers or testimonials.

Now give me a short plan: which files you'll create or change for (1) the theme, (2) navbar and footer, (3) Home, (4) Services and service detail, (5) Case Studies and detail, (6) Blog, (7) About, (8) Contact. Don't edit anything yet.
```

---

## Prompt 2: Theme, fonts and logo

```
Apply the design system from design-reference/index.html (see the CSS :root variables) to the public site. Use Tailwind config and/or src/index.css, whichever this project uses.

Colors:
- Deep olive (dark sections, hero cards): #576240; darker olive: #3A4830; hero glow: #6E7A55
- Page background: #F5F5EF; light olive for chips and hovers: #E7E9DC
- Accent gold (highlighted words, buttons, highlight bars, labels): #D1BF97; soft gold: #EFE7D4
- Icon backgrounds: #C5B487
- Main text: #1E2616; muted text: #555F4A

Fonts (Google Fonts, display=swap): "Plus Jakarta Sans" 600/700/800 for headings, "Inter" 400/500/600 for body, "Comfortaa" 600/700 for the logo wordmark only.

Shared components to create and reuse on every page:
- Button: gold pill (primary), white-outline pill on dark backgrounds (ghost), white with a thin border (line)
- SectionTitle: big centered heading with one word on a gold marker highlight (the .hl class), plus a subtitle
- Eyebrow label: small, uppercase, letter-spaced, gold
- PageHero: a rounded (36px) deep olive card with a dot texture, breadcrumb, H1 with gold words, intro, buttons, and an optional tilted polaroid image on the right (see .phero)
- Card, Chip, the tilted Polaroid frame, and the scroll reveal (fade up; off when the user prefers reduced motion)

Logo: the circle mark from public/logo.svg drawn in currentColor (olive in the navbar, white in the footer), next to "Social Entities" in Comfortaa 700, olive.

Don't touch admin pages.
```

---

## Prompt 3: Navbar, footer and WhatsApp button

```
Rebuild the public Navbar and Footer to match design-reference/index.html exactly. Admin routes must stay hidden from both, as they are now.

Navbar: floating sticky white pill bar (86% opacity, blur), the new logo, links Home / Services / Case Studies / Blogs / About Us / Contact Us (active link gets a light olive pill), and a gold "Book a free call" button linking to the WhatsApp URL in src/data/brand.ts. On mobile: a hamburger that opens a rounded white dropdown.

Footer: darker olive (#3A4830), rounded top corners, 4 columns: logo + about text + social icons (LinkedIn, Instagram, Facebook, TikTok, WhatsApp); Explore links; Services links; Contact (address, email, phone). Bottom row: "© 2026 Social Entities Agency. All rights reserved." and a small, faint "Admin portal" link.

Also update src/data/brand.ts with my new office address:
- streetAddress: 'House 346, Block H-1, Phase 2, Johar Town'
- addressLocality: 'Lahore', addressRegion: 'Punjab', postalCode: '54770', addressCountry: 'PK'
- OFFICE_ADDRESS_TEXT: 'House 346, Block H-1, Phase 2, Johar Town, Lahore 54770, Pakistan'
Make sure every place that shows the address reads it from brand.ts.

Add the floating green WhatsApp button (bottom right) to every public page.
```

---

## Prompt 4: Home page

```
Rebuild the Home page ("/") to match the #home section of design-reference/index.html, section by section:

1. Hero: deep olive rounded card, 4 tilted floating polaroids (newspaper, content, performance, graphics images), "Brand builders" and "Growth partners" tags, eyebrow, H1 "Empowering brands in the digital age" with "brands" and "digital age" in gold, intro, 2 buttons, and the location line. Hide the polaroids under 1180px.
2. Stats: 270+ Clients served, 7+ Years served, 23+ Mega projects, 4 Countries.
   IMPORTANT: the final numbers must be in the server-rendered HTML (SSR). Right now Google sees "0+". Render the real value on the server and only animate the count-up in the browser.
3. Mission and vision panel, then 10 colored service tiles (all 9 services + "Not sure? Ask us"), each linking to its service page.
4. Free growth audit card (SEO / AEO / GEO / ROAS boxes).
5. "What we do best": 9 service cards from serviceDirectory, plus the full-width "Need more than one?" card.
6. "What you get": team photo + 4 cards with line icons on #C5B487 backgrounds.
7. Client logos: round bubbles, 5 columns, in a white panel.
8. "How we work": 4 tabs with image + big step number.
9. "Latest results": the case study card pulled from my real case study data (not hard-coded), linking to its page.
10. Closing CTA card.

Service order everywhere on the site: Marketing Consultation, Digital Marketing, Performance Marketing, Search Engine Optimization, Content Creation, Graphics Designing, Influencer Marketing, E-Commerce, IT Solutions. Reorder serviceDirectory to match.

Fully responsive: no horizontal scroll at 360px.
```

---

## Prompt 5: Services and service detail pages

```
Rebuild "/services" and "/services/:serviceId" to match the #services and #service-<id> sections of design-reference/index.html.

/services: PageHero ("Everything your brand needs to grow" with a polaroid), a row of platform badges (Google Ads, Meta, Meta AI, Google Analytics, Shopify, WordPress, using the existing images), "Our services" with filter pills (All / Strategy / Growth / Creative / Technology) over the 9 service cards, the "One plan, four steps" dark card, and the closing CTA.
Groups: Strategy = marketing-consultation; Growth = digital-marketing, performance-marketing, search-engine-optimization; Creative = content-creation, graphic-designing, influencer-marketing; Technology = e-commerce, it-solutions.

/services/:serviceId (keep all existing data, SEO and JSON-LD): PageHero with a back link, breadcrumb, title (seoName if it exists), tagline, tag chips, buttons and a polaroid of the service image. Then the description as a large centered paragraph, "What you get" deliverable cards with gold check circles, "How we deliver" 4 dark olive step cards, the Toolkit card next to the FAQ accordion (first one open), "Explore more services" (3 related cards), and the closing CTA.
Image per service: as in design-reference (influencer-marketing uses the newspaper image, e-commerce uses the growth arrow image).
```

---

## Prompt 6: Case Studies, case study detail and the 404 bug

```
Rebuild "/case-studies" and "/case-studies/:slug" to match the #case-studies and #case-skin-care-clinic sections of design-reference/index.html. Keep loading the data from caseStudyStorage / initial SSR data exactly as now.

List page: centered PageHero, the category filter pills, large case-study cards (image left; category chips, title, summary, metric boxes and "Read the full case study" on the right), the dashed "More case studies on the way" box, and the closing CTA.

Detail page: PageHero with a back link, category/industry/date chips, title and summary on the left, and the metrics as 4 boxes on the right. Then a 2-column layout: the article in a white rounded card (render contentHtml, styled like .prose and .phase), and a sticky sidebar with Client / Industry / Services / Timeline plus a dark "Want growth like this?" CTA card.

BUG TO FIX: the case study detail page currently returns HTTP status 404 to Google even though it shows content (check entry-server.tsx and the server/SSR route handling). Real case studies must return 200. Only truly missing slugs should return 404. Show me how you verified this.

Also remove the public "Manage & Add Case Studies (Admin)" button from this page. Admins use the admin portal.
```

---

## Prompt 7: Blog page

```
Rebuild "/blog" to match the #blog section of design-reference/index.html. Keep loading posts from blogStorage / SSR data exactly as now. Each card still links to its LinkedIn URL.

Layout: centered PageHero, category filter pills, a 3-column grid of post cards (olive gradient top with a dot pattern, big faint quote mark and a gold category chip; then title, summary, author and read time), and the "Follow Social Entities on LinkedIn" band.
Do NOT add the sample posts from the design. If there are no posts, show a friendly empty state in the same style with a "Follow us on LinkedIn" button.

Remove the public "Manage Blogs in CRM Portal" and "Add Blog in CRM" buttons from this page.
```

---

## Prompt 8: About page with founder section

```
Rebuild "/about" to match the #about section of design-reference/index.html.

1. PageHero "Driven by creativity, defined by results" with a team polaroid and a "7+ years" tag.
2. Our story: text card + newspaper image.
3. Meet the founder: copy design-reference/images/founder.jpg into src/assets/images/founder.jpg and use it in the tilted frame with the "Founder" tag and the logo badge. Name: Makhdoom Ahmad. Title: Founder, Marketing Strategist & Performance Marketing Expert. Use the 2-paragraph message, the "Specialist in" chips, and the buttons (LinkedIn: https://www.linkedin.com/in/makhdoomahmad, plus Book a call). Don't include the small "Draft" note from the design.
   Also add a Person JSON-LD for the founder (name, jobTitle, image, sameAs his LinkedIn, worksFor the organization ORG_ID from brand.ts).
4. The stats row (same SSR rule as Home).
5. "What we stand for" value pills.
6. "Where we work": copy design-reference/images/world_map_clean.jpg into src/assets/images/ and overlay the pins exactly as in the design (Lahore HQ in gold with a label; Dubai, London, Berlin, New York, Sydney), plus the 6 market rows (Pakistan, UAE, UK, Europe, USA, Australia). Link each row to its existing /locations/<id> page.
7. Closing CTA.
```

---

## Prompt 9: Contact page

```
Rebuild "/contact" to match the #contact section of design-reference/index.html. KEEP my existing form submission logic and fields exactly as they work now. Only change the look and add the Phone/WhatsApp field if it's easy to include in the existing submit.

Layout: centered PageHero "Let's start a conversation", info cards on the left (WhatsApp/call, email, address from brand.ts, response time, and a dark "Prefer to talk?" card), the form card on the right (first/last name, email, phone, service dropdown listing all 9 services + General inquiry, message, gold submit button), then the "Common questions" FAQ accordion and the closing CTA.
Add FAQPage JSON-LD for those 4 questions.
```

---

## Prompt 10: Final check

```
Run the production build (npm run build) and fix any errors. Then check and report:
- Every public page at 390px, 768px and 1366px: no horizontal scroll, nothing overlapping, mobile menu works
- The admin/CRM portal still logs in, and blogs and case studies can still be added and edited
- View the page source (not the inspector) of Home and About: the stat numbers are real values, not 0
- Every public page and the case study detail page return HTTP 200, and a fake URL returns 404
- No broken links or missing images, and every image has alt text
- The new address shows everywhere and the old Gulberg address is gone
List anything I should check myself.
```

---

## When it all looks right

```
git add -A && git commit -m "New website design"
```
Then deploy the way you usually do. Send me the live link and I'll review it before we start SEO, AEO and GEO.

---

## Fix prompt (after review of localhost:3003)

```
I compared the running site with design-reference/index.html. Please fix these differences so it matches the design exactly. Don't touch the admin portal, /api or the URLs.

1. Heading weight: every h1, h2 and h3 renders at font-weight 400. In the design they're Plus Jakarta Sans 800 (h1/h2) and 700-800 (h3/h4), with letter-spacing -0.02em and line-height 1.1. Fix this globally.
2. Body font: body currently uses "Canva Sans". Change the body font to "Inter" (400/500/600, loaded from Google Fonts) as in the design. Keep Plus Jakarta Sans for headings and Comfortaa only for the logo wordmark.
3. Section title highlight: in the design, the highlighted word in section titles ("across borders", "vision", "do best", "get", "leading brands", "work", "results", etc.) sits on a gold marker bar: background: linear-gradient(transparent 12%, #D1BF97 12%, #D1BF97 92%, transparent 92%); padding 0 .12em; border-radius 6px; and the text stays dark (#1E2616). Right now it's olive text with no bar. Match the .hl class.
   Inside dark olive cards (hero, audit card, closing CTA, page heroes), the gold words are gold TEXT (#D1BF97) with no bar. That part is already correct.
4. Home hero layout: in the design, all the hero text is CENTERED (eyebrow, H1 max-width 720px, paragraph, buttons, location line). The 4 tilted polaroids sit in the four CORNERS of the card (top-left, bottom-left, top-right, bottom-right; see .p1–.p4), with the "Brand builders" tag on the left and "Growth partners" on the right, plus the small arrow doodle. Right now the text is left-aligned and the photos are clustered on the right. Rebuild the hero to match.
5. About page: it currently only has the hero and "Our story". Build the rest of the #about section from the design: Meet the founder (design-reference/images/founder.jpg, Makhdoom Ahmad, title, message, Specialist in chips, LinkedIn https://www.linkedin.com/in/makhdoomahmad), the stats row, "What we stand for" value pills, "Where we work" with design-reference/images/world_map_clean.jpg plus the pins and 6 market rows, and the closing CTA. Add the founder Person JSON-LD.
6. After fixing, run "npm run build" and then preview the production build (not the dev server). In production, check the HTTP status codes: a real case study page must return 200, and /case-studies/does-not-exist and /some-fake-page must return 404. The dev server always returns 200, so it can't be used for this check.

Then compare each page side by side with design-reference/index.html (open it in the browser too) and list anything that still differs.
```
