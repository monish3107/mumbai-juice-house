# Local Business Website PRD — Mumbai Juice House

> **Status:** Ready for AI builder. All supplied assets inspected and catalogued below.
> **Last updated:** December 2026

---

## 1. Business Brief

| Field | Answer |
| --- | --- |
| **Business name** | Mumbai Juice House (मुंबई ज्यूस हाऊस) |
| **Business type** | Juice bar / Fast food restaurant (quick-service, takeaway & dine-in) |
| **City and neighbourhood** | Vikhroli East, Mumbai, Maharashtra |
| **Full address** | *(To be confirmed — Swiggy listing shows Vikhroli East, Mumbai)* |
| **Phone** | *(Not supplied — owner to fill)* |
| **Opening hours** | *(Not supplied — owner to fill)* |
| **Google Maps listing link** | *(Not supplied — owner to fill)* |
| **Social links** | *(Not supplied — owner to fill)* |
| **Swiggy Dineout link** | https://www.swiggy.com/restaurants/mumbai/vikhroli-east/mumbai-juice-house-1433071/dineout |
| **Main visitor action** | Order on Swiggy / Visit / Call |
| **Target customers** | College students, young adults, families, office workers — quick bites, fresh juices, milkshakes, fast food |
| **Brand personality** | Vibrant, energetic, youthful, colourful, Mumbai street-food culture with modern fast-food twist |
| **Colours** | Deep maroon/burgundy (primary), warm orange/gold (accent), cream (background), green (fresh/healthy hint) |
| **Services/products with prices** | Full menu extracted from 4 supplied menu board images — see §4 |
| **Real reviews to show** | *(Not supplied — owner to provide; section hidden until then)* |
| **Assets attached** | Menu board images (4) |
| **Hosting** | Vercel (free tier sufficient for static site without admin panel) |

---

## 2. Asset Inventory

### 2.1 Logo
| File | Description |
| --- | --- |
| *(Present in menu images)* | "मुंबई ज्यूस हाऊस" in Devanagari script with orange/juice drop motif. Appears on menu boards. High-resolution logo file needed. |

### 2.2 Menu Board Images (source of price data)
| File | Sections visible |
| --- | --- |
| `image.png` | Pizza Regular, Pizza Big Size, Burger, French Fries, Other Special, Special Platter, Hot Beverage |
| `image(1).png` | Sandwich (Regular & Toast), Cheese Sandwich (Regular & Toast), Grill Sandwich 3 Layer, Kulcha Sandwich |
| `image(2).png` | Chocolate Milkshakes, Cream Milkshake, Blossom, Mojito |
| `image(3).png` | Juice, Milkshakes, Vanilla Milkshake |

### 2.3 Food & Interior Photos
| File | Description |
| --- | --- |
| *(Not supplied — to be requested)* | No food or interior photos supplied. Owner should provide: storefront, interior seating, juice/milkshake shots, pizza/burger/fries shots, sandwich shots. |

---

## 3. Design Direction

**Visual identity (from menu boards):**
- **Primary colour:** Deep maroon/burgundy `#8B0000` / `#722F37` (from menu backgrounds)
- **Accent colour:** Warm orange/gold `#FF8C00` / `#DAA520` (from menu headers, borders)
- **Background:** Warm cream `#FFF8DC` / `#FAEBD7` (text areas)
- **Supporting:** Fresh green `#228B22` (for juice/fresh items), chocolate brown `#8B4513` (for chocolate items)
- **Text:** Cream/white on dark backgrounds; deep maroon on light backgrounds
- **Typography:** Bold, decorative headers with vintage Bollywood/Mumbai street-food poster feel; clean sans-serif for body
- **Motifs:** Juice drops, fruit slices, Mumbai street-food culture, vintage Indian advertising poster style

**One memorable visual element:** The vibrant maroon-and-gold menu board aesthetic itself — the site should feel like a modern digital version of a classic Mumbai juice bar menu board, with bold typography and hungry-energy colours.

**Photography:** No photos supplied yet. When provided, they should be colour-graded warm (oranges, golds) to match brand.

**Layout:** Mobile-first single-page. Warm, appetising theme that makes visitors hungry.

---

## 3A. Art Direction — Awwwards-Standard Design

> **This site must not look like a template.** It should feel like a digital experience crafted by a top-tier creative studio. The Mumbai street-food juice bar theme is inherently energetic — lean into it fully.

### Creative Concept: "Mumbai's Juice Capital"

The entire site should feel like walking through a bustling Mumbai street at golden hour — neon signs, sizzling grills, the sound of blenders, the smell of fresh fruit. The user should feel the *energy* of a Mumbai juice bar, not scroll a generic restaurant site.

### Signature Interactions & Motion

| Element | Direction |
| --- | --- |
| **Hero** | Full-viewport immersive colour field (maroon-to-orange gradient) with floating fruit/juice particle effects. Headline text animates in with a "pouring" stagger — letters cascade down like juice being poured. A gentle parallax on scroll makes background elements drift. |
| **Scroll experience** | Smooth scroll (Lenis or CSS scroll-behavior with custom easing). Sections transition with liquid-like clip-path reveals — content pours into view. |
| **Menu section** | Cards animate in with a "sizzling" stagger — each card pops in with a slight bounce. Hover states cause a gentle "steam" rise effect + shadow glow. |
| **Typography animation** | Section headings use a text-reveal animation — characters emerge from a blurred, liquid state to sharp clarity, mimicking a splash settling. |
| **Gallery** | Horizontal scroll strip on desktop (drag to scroll), masonry grid on mobile. Images have a subtle warm-light overlay that shifts like sunlight through a juice glass. Full-screen viewer opens with a "zoom from thumbnail" fluid animation. |
| **Buttons** | Primary buttons have a "juice splash" ripple effect on click — expanding circles like a drop hitting liquid. |
| **Navigation** | On scroll, the nav bar gets a frosted-glass (backdrop-blur) effect with a subtle orange tint, as if viewing the page through juice. Active link indicator is a small animated droplet underline. |
| **Cursor (desktop)** | Custom cursor: a small juice drop that leaves a faint trailing splash. Over interactive elements, the cursor expands and fills with a liquid slosh. |
| **Loading screen** | Branded preloader: the Mumbai Juice House logo (juice drop) fills up like a glass being poured, then the page "pours in" with a liquid wipe transition. |
| **Footer** | Deep maroon gradient to near-black, with faint animated bubble particles rising slowly like fizz in a soda. Social icons float with gentle bobbing on hover. |

### Visual Craft Details

- **Juice splash particle system** — A subtle, animated overlay of rising bubbles/droplets on section backgrounds (CSS or canvas), evoking freshness and fizz.
- **Depth layers** — Use CSS `translateZ` / parallax layering so background elements (fruit illustrations, steam) move slower than foreground content, creating a sense of depth.
- **Colour grading** — Photos should be slightly colour-graded toward the brand palette (warmer oranges, deeper reds) via CSS filters to unify the visual language.
- **Micro-interactions** — Every interactive element (cards, buttons, links, gallery items) must have a purposeful, physics-based animation. Nothing should feel static or default.
- **Iconography** — Custom line-icon set in the style of fruit slices, juice glasses, straws, blenders, and Mumbai street-food elements. No generic icon-library defaults without modification.
- **Noise/grain overlay** — A very subtle film-grain texture over the entire page to prevent the "flat digital" look and add tactile richness.

### Typography Direction

- **Headings:** Bold, decorative, slightly retro — evoking vintage Indian advertising posters and Mumbai street signage. Consider "Rozha One", "Yatra One", or "Tiro Devanagari" for Hindi accents; "Archivo Black" or "Bebas Neue" for English headers.
- **Body:** Clean, highly legible sans-serif (e.g., "Inter", "DM Sans", or "Satoshi") with generous line-height for readability on warm backgrounds.
- **Accent:** A handwritten or script font for occasional playful labels (e.g., "freshly squeezed", "bestseller", "must try") — used sparingly, like chalk on a juice bar board.

### Layout & Composition

- **Asymmetry** — Avoid centered, symmetrical layouts. Use offset grids, overlapping elements, and broken-grid compositions (e.g., a menu card overlapping a large background image, text wrapping around a circular juice glass photo).
- **Generous whitespace** — Let the warm cream breathe. Content should feel curated, not crammed.
- **Oversized elements** — Section numbers (01, 02, 03...) displayed at huge scale (200px+) with low opacity as background texture, styled like vintage price tags.
- **Mixed media** — Combine photos with graphic shapes: circles (fruit slices), wavy dividers (liquid), dashed lines (straws) as decorative borders.
- **Sticky/scroll-driven elements** — One or two sections where an image stays pinned while text scrolls past it (scroll-jacking done tastefully).

### Sound (Optional, off by default)

- A subtle "juice bar ambience" toggle in the footer — blenders whirring, ice clinking, Mumbai street sounds muffled in background. Off by default, with clear visual indication. Must respect `prefers-reduced-motion` and never autoplay.

### Accessibility Guardrails for Motion

- All animations respect `prefers-reduced-motion: reduce` — disable particle effects, parallax, custom cursor, and smooth scroll for users who request it.
- Ensure the site remains fully functional and beautiful with JavaScript animations disabled (progressive enhancement).
- Maintain WCAG AA contrast ratios on all text over animated backgrounds.

### Reference Sites for Inspiration (style, not content)

- **Active Theory** — WebGL immersion and scroll-driven storytelling
- **Locomotive** — Smooth scroll, parallax depth, typography craft
- **Cuberto** — Custom cursor, fluid hover states, tactile micro-interactions
- **Lusion** — Atmospheric 3D and lighting effects
- **Obys Agency** — Awwwards-level typography and layout composition

> **Bottom line:** When a visitor lands on this site, they should immediately feel hungry and thirsty and think *"I need a juice and a burger right now"* — before they even read a single menu item. The website itself should be as appetising as the food.

---

## 4. Catalogue (Full Menu)

> All prices in INR (₹), transcribed from supplied menu board images.

### 4.1 Pizza Regular
| Item | Price (₹) |
| --- | --- |
| Tomato Pizza | 100 |
| Plain Cheese Pizza | 120 |
| Veg Pizza | 120 |
| Corn Cheese Pizza | 130 |
| Bell Pepper Pizza | 140 |
| Schezwan Pizza | 140 |
| Paneer Veg Cheese Pizza | 150 |
| Pasta Pizza | 160 |
| Paneer Makhani Cheese Pizza | 160 |
| Paneer Tikka Pizza | 170 |
| Cheese Burst Pizza | 180 |
| Mumbai Juice House Special Pizza | 200 |

### 4.2 Pizza Big Size
| Item | Price (₹) |
| --- | --- |
| Tomato Pizza | 140 |
| Plain Cheese Pizza | 160 |
| Veg Pizza | 160 |
| Corn Cheese Pizza | 170 |
| Bell Pepper Pizza | 180 |
| Schezwan Pizza | 180 |
| Paneer Veg Cheese Pizza | 190 |
| Pasta Pizza | 200 |
| Paneer Makhani Cheese Pizza | 200 |
| Paneer Tikka Pizza | 210 |
| Cheese Burst Pizza | 220 |
| Mumbai Juice House Special Pizza | 240 |

### 4.3 Burger
| Item | Price (₹) |
| --- | --- |
| Veg Burger | 90 |
| Tandoor Mayo Veg Cheese | 110 |
| Mexican Burger | 120 |
| Smoky Peri Peri Burger | 130 |
| Double Cheese Tikki Burger | 150 |
| Paneer Tikki Burger | 150 |
| MJH Special Burger | 150 |

### 4.4 French Fries
| Item | Price (₹) |
| --- | --- |
| Plain Fries | 100 |
| Peri Peri Fries | 120 |
| Cheese Fries | 130 |
| Tandoori Chilli Fries | 130 |
| Chipotle Fries | 130 |
| Peri Peri With Cheese Fries | 150 |
| Peri Peri With Chipotle | 150 |
| Smoky Peri Peri Fries | 150 |
| Pizza Fries | 150 |

### 4.5 Other Special
| Item | Price (₹) |
| --- | --- |
| Mayo Wafer Pav | 20 |
| Tandoor Mayo Wafer Pav | 30 |
| Cheese Wafer Pav | 40 |
| Melting Cheese Wafer Pav | 80 |
| Garlic Bread | 90 |
| Garlic Pizza Bread | 120 |
| Veg Cheese Panini | 90 |
| Paneer Panini | 100 |
| Cheese Garlic Panini | 110 |
| Masala Cheese Panini | 120 |
| Cheese Nuggets | 150 |

### 4.6 Special Platter
| Item | Price (₹) | Includes |
| --- | --- | --- |
| Special Platter | 270 | Veg Cheese Toast Sandwich + Garlic Bread + Fries + Lemon or Mint Mojito |

### 4.7 Hot Beverage
| Item | Price (₹) |
| --- | --- |
| Elaichi Tea | 20 |
| Coffee | 30 |
| Tea & Ban Maska Combo | 50 |

### 4.8 Sandwich (Regular / Toast)
| Item | Regular (₹) | Toast (₹) |
| --- | --- | --- |
| Chutney Sandwich | 30 | 40 |
| Aloo Sandwich | 30 | 40 |
| Veg Sandwich | 30 | 40 |
| Masala Sandwich | 30 | 40 |
| Jam Sandwich | 30 | 40 |
| Chocolate Sandwich | — | 60 |
| Bread Butter | 30 | 35 |

### 4.9 Cheese Sandwich (Regular / Toast)
| Item | Regular (₹) | Toast (₹) |
| --- | --- | --- |
| Veg Cheese Sandwich | 60 | 75 |
| Aloo Cheese Sandwich | 60 | 75 |
| Plain Cheese Sandwich | 60 | 75 |
| Masala Cheese Sandwich | 60 | 85 |
| Chilli Cheese Sandwich | — | 80 |
| Mayo Veg Cheese Sandwich | — | 90 |
| Paneer Veg Cheese | — | 110 |
| Paneer Makhni Cheese | — | 125 |
| Corn Cheese Sandwich | — | 125 |
| Paneer Corn Cheese | — | 140 |
| Melting Cheese Sandwich | — | 160 |
| Open Cheese Sandwich | — | 140 |
| Paneer Bhurji Cheese Sandwich | — | 150 |

### 4.10 Grill Sandwich (3 Layer)
| Item | Price (₹) |
| --- | --- |
| Plain Cheese Grill | 110 |
| Aloo Cheese Grill | 110 |
| Veg Cheese Grill | 120 |
| Chilli Cheese Grill | 120 |
| Masala Cheese Grill | 140 |
| Paneer Makhni Grill | 150 |
| Mayo Veg Cheese Grill | 150 |
| Corn Cheese Grill | 150 |
| Peri Peri Cheese Grill | 150 |
| Tandoor Cheese Grill | 150 |
| Pahadi Cheese Grill | 180 |
| Melting Cheese Grill | 220 |

### 4.11 Kulcha Sandwich
| Item | Price (₹) |
| --- | --- |
| Plain Kulcha | 90 |
| Cheese Garlic Kulcha | 110 |
| Veg Corn Cheese Kulcha | 120 |
| Paneer Veg Cheese Kulcha | 130 |
| Masala Cheese Kulcha | 130 |
| Paneer Makhni Cheese Kulcha | 140 |

### 4.12 Juice
| Item | Price (₹) |
| --- | --- |
| Aamla | 40 |
| ABC (Apple Beetroot Carrot) | 120 |
| All India | 70 |
| Apple | 80 |
| Blackberry | 150 |
| Beetroot | 50 |
| Carrot | 50 |
| Cocktail | 80 |
| Chiku | 70 |
| Dragon | 130 |
| Fresh Lemon | 20 |
| Ganga Jamuna | 90 |
| Ginger Lemon | 50 |
| Guava | 60 |
| Grapes | 120 |
| Kiwi | 120 |
| Kokam | 50 |
| Maramari | 80 |
| Muskmelon | 60 |
| Sweet Lemon | 70 |
| Orange | 90 |
| Pineapple | 70 |
| Pineapple Anar | 100 |
| Pomegranate | 100 |
| Sikandar Sarbat | 50 |
| Watermelon | 60 |
| Watermelon Anar | 100 |

### 4.13 Milkshakes
| Item | Price (₹) |
| --- | --- |
| Anjeer Milkshake | 140 |
| Apple Milkshake | 100 |
| Avocado Milkshake | 170 |
| Badam Milkshake | 180 |
| Banana Milkshake | 60 |
| Chiku Milkshake | 80 |
| Chocolate Milkshake | 90 |
| Cocktail Milkshake | 100 |
| Coconut Crunch | 120 |
| Coconut Punch | 120 |
| Cold Coffee | 80 |
| Custard Apple Milkshake | 150 |
| Cashew Anjeer Milkshake | 180 |
| Cashew Milkshake | 180 |
| Dates Milkshake | 140 |
| Dragon Milkshake | 180 |
| Dry Fruits Milkshake | 180 |
| Grapes Milkshake | 140 |
| Guava Milkshake | 100 |
| Kit Kat Milkshake | 140 |
| Kiwi Milkshake | 150 |
| Mango Milkshake | 130 |
| Muskmelon Milkshake | 80 |
| Oreo Chocolate Milkshake | 80 |
| Papaya Milkshake | 80 |
| Peach Milkshake | 150 |
| Pineapple Milkshake | 100 |
| Strawberry Milkshake | 130 |
| Watermelon Milkshake | 80 |

### 4.14 Chocolate Milkshakes
| Item | Price (₹) |
| --- | --- |
| Banana Chocolate Milkshake | 100 |
| Cashew Anjeer Chocolate Milkshake | 200 |
| Chiku Chocolate Milkshake | 130 |
| Chiku Oreo Chocolate Milkshake | 100 |
| Chocolate Crush Chocolate Milkshake | 100 |
| Coffee Crush Chocolate Milkshake | 100 |
| Custard Apple Chocolate Milkshake | 160 |
| Custard Apple Dry Chocolate Milkshake | 220 |
| Dry Fruit Chocolate Milkshake | 200 |
| Go Green Chocolate Milkshake | 130 |
| Kiwi Crush Chocolate Milkshake | 130 |
| Strawberry Dry Chocolate Milkshake | 200 |
| Vanilla Chocolate Milkshake | 150 |

### 4.15 Vanilla Milkshakes
| Item | Price (₹) |
| --- | --- |
| Anjeer Vanilla Milkshake | 170 |
| Apple Vanilla Milkshake | 120 |
| Avocado Vanilla Milkshake | 200 |
| Banana Vanilla Milkshake | 90 |
| Butterscotch Vanilla Milkshake | 80 |
| Cashew Anjeer Vanilla Milkshake | 220 |
| Cashew Vanilla Milkshake | 220 |
| Chiku Vanilla Milkshake | 120 |
| Coffee Vanilla Milkshake | 100 |
| Custard Apple Vanilla Milkshake | 160 |
| Dates Vanilla Milkshake | 160 |
| Dry Fruits Vanilla Milkshake | 220 |
| Guava Vanilla Milkshake | 110 |
| Kesar Vanilla Milkshake | 80 |
| Kiwi Vanilla Milkshake | 180 |
| Mango Vanilla Milkshake | 160 |
| Oreo Vanilla Milkshake | 120 |
| Peach Vanilla Milkshake | 180 |
| Rose Vanilla Milkshake | 80 |
| Strawberry Vanilla Milkshake | 160 |
| Vanilla Milkshake | 120 |

### 4.16 Cream Milkshakes
| Item | Price (₹) |
| --- | --- |
| Custard Apple Cream | 200 |
| Strawberry Cream | 200 |
| Anjeer Cream | 200 |
| Mango Cream | 200 |

### 4.17 Blossom
| Item | Price (₹) |
| --- | --- |
| Summer Blossom | 120 |
| Pineapple Blossom | 100 |
| Watermelon Blossom | 100 |

### 4.18 Mojito (Non-Alcoholic)
| Item | Price (₹) |
| --- | --- |
| Black Coraco | 70 |
| Fresh Lemon Soda | 30 |
| Fresh Lemon Mint | 30 |
| Guava | 80 |
| Jeera Masala Soda | 70 |
| Kairi Panna | 70 |
| Lichi | 80 |
| Masala Kacchi Kairi | 70 |
| Masala Kala Khatta | 70 |
| Orange Mojito | 100 |
| Watermelon Mojito | 100 |

---

## 5. Website Sections

Default order:

1. **Navigation** — Logo + links: Home, Menu, About, Gallery, Find Us, Order Online. Hamburger on mobile. Sticky, semi-transparent maroon with blur on scroll.
2. **Hero** — Headline: "Mumbai's Juiciest Secret" (or owner-preferred line). Supporting line: "Fresh juices, loaded milkshakes, sizzling fast food & more — right in the heart of Vikhroli." Strong colour-field background with floating fruit particles. Primary button: "Order on Swiggy". Secondary: "View Menu".
3. **Highlights** — 4–6 featured items. Suggested: MJH Special Pizza, Special Platter, Mango Milkshake, Peri Peri Fries, Mumbai Juice House Special Pizza, Kesar Vanilla Milkshake.
4. **Catalogue / Menu** — Category filter tabs: All, Pizza, Burger, Fries, Sandwich, Grill Sandwich, Kulcha, Other Special, Juice, Milkshakes, Chocolate Milkshakes, Vanilla Milkshakes, Cream & Blossom, Mojito, Beverages. Cards show name, price. Pizza cards show both Regular/Big Size prices. Sandwich cards show both Regular/Toast prices.
5. **Feature** — Signature offering: "The MJH Special Platter" — combo meal at ₹270. Highlight value and variety.
6. **About** — Short story: "Mumbai Juice House brings together the best of Mumbai's street food culture..." 
7. **Type-specific section** — "Fresh & Fruity" — showcase the juice collection (27 varieties) and milkshake collection (50+ varieties) since these are the namesake specialities.
8. **Gallery** — Responsive grid using owner-supplied photos. Full-screen viewer with keyboard arrows + Escape.
9. **Reviews** — *(Hidden until owner supplies real reviews)*
10. **Find Us** — Address, tap-to-call, hours, directions button, embedded map (once verified). Prominent "Order on Swiggy" button linking to Swiggy Dineout page.
11. **Footer** — Logo, tagline, quick links, address, social icons, Swiggy link, copyright.

**Out of scope:** Online ordering (direct), payments, customer accounts, delivery tracking, table reservations, admin panel.

---

## 6. Technical Requirements

- **Stack:** React, Vite, Tailwind CSS, Framer Motion, Lucide icons. Static site — no backend required.
- **Hosting:** Vercel free tier (no server-side functionality needed).
- All content in one structured data object with defaults; nothing hardcoded in components.
- Optimised WebP images, lazy loading below fold, minimal layout shift.
- Page title, meta description, social preview image, favicon, local business structured data (only with verified address/phone).
- Deliverables: source code, README (local + deployment steps).

---

## 7. Testing Checklist

Run in a real browser, not by reading code.

- [ ] Screen widths 320, 390, 768, 1366, 1920px — no overlap, sideways scroll, or blank space.
- [ ] All navigation links work.
- [ ] Swiggy link opens correct page.
- [ ] Menu category filters work.
- [ ] Every price matches §4 of this PRD.
- [ ] Gallery lightbox works with keyboard navigation.
- [ ] No horizontal overflow.
- [ ] Images are optimised.
- [ ] Reduced-motion mode works.
- [ ] Installs and runs on Windows, Linux, macOS.

---

## 8. Done When

- [ ] Site looks like Mumbai Juice House, not a generic template.
- [ ] Site meets the Awwwards-standard art direction in §3A — immersive, motion-rich, and visually distinctive.
- [ ] All supplied content accurate; nothing invented.
- [ ] Swiggy link prominent and functional.
- [ ] All tests pass, or failures/untested items are listed.
- [ ] Facts-to-confirm and assets-needed list delivered (see below).

---

## 9. Facts for Owner to Confirm

1. **Address** — confirm full street address for Find Us section.
2. **Phone number** — for tap-to-call.
3. **Opening hours** — daily timings.
4. **Google Maps link** — for directions button.
5. **Social links** — Instagram/Facebook page URLs.
6. **Hero headline preference** — "Mumbai's Juiciest Secret" suggested; owner to confirm or supply alternative.
7. **Item name spellings** — confirm: "Maxican Burger" (should it be "Mexican"?), "Tandoor" vs "Tandoori" (menu uses both), "Anjeer" vs "Anjir" (menu uses both spellings).
8. **Chocolate Sandwich** — only Toast price shown (₹60); confirm no Regular version.
9. **Chilli Cheese Sandwich** — only Toast price shown (₹80); confirm no Regular version.
10. **Reviews** — supply 3–5 real reviews with customer names, ratings, dates, and source.

---

## 10. Assets Still Needed

- [ ] High-resolution logo file (PNG with transparency preferred)
- [ ] Storefront photo
- [ ] Interior seating photo
- [ ] Food photos: pizza, burger, fries, sandwiches, juices, milkshakes
- [ ] Any staff/team photos if About section should include them
- [ ] Real customer reviews with source links

---

**PRD prepared:** December 29, 2026
**Based on:** 4 supplied menu board images + Swiggy Dineout link
**Ready for:** AI website builder handoff
