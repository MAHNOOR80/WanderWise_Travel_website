# WanderWise Travels — Travel & Tour Packages Catalogue Website

**Tagline:** *Your Journey, Our Responsibility.*  
**Purpose:** University ITC Lab Project (Built with **pure HTML5 and CSS3 only** — no JavaScript, React, Bootstrap, or frameworks).

---

## Project Overview

WanderWise Travels is a responsive, multi-page travel agency catalogue website showcasing **10 sample tour packages** across **Domestic**, **International**, and **Religious** categories. All package prices, durations, facilities, testimonials, and contact details are **illustrative / fictional** for academic demonstration.

---

## Folder Structure

```text
Wander_WiseTravels_website/
├── index.html          # Home page (Hero, Categories, Clickable Featured Tours, Why Choose Us, Testimonials)
├── packages.html       # Complete 10-package catalogue, comparison table & detailed anchor sections
├── about.html          # Company intro, mission, vision, services, ordered booking steps & gallery
├── contact.html        # Demo contact info, office hours table & HTML5-validated inquiry form
├── css/
│   └── style.css       # External stylesheet (CSS Variables, Flexbox, Grid, Pure CSS Menu, :target highlight)
├── images/             # Local high-resolution destination & banner photography (.jpg)
│   ├── hero.jpg
│   ├── hunza.jpg
│   ├── skardu.jpg
│   ├── swat.jpg
│   ├── murree.jpg
│   ├── naran.jpg
│   ├── dubai.jpg
│   ├── turkey.jpg
│   ├── maldives.jpg
│   ├── makkah.jpg
│   ├── madinah.jpg
│   └── about-travel.jpg
└── README.md
```

---

## Travel Packages Included (Illustrative)

| Package | Category | Sample Price (PKR) | Sample Duration | Detail Section |
|---|---|---:|---|---|
| Hunza Valley Adventure | Domestic | 45,000 | 5 Days / 4 Nights | `packages.html#hunza-details` |
| Skardu Explorer | Domestic | 55,000 | 6 Days / 5 Nights | `packages.html#skardu-details` |
| Swat Valley Escape | Domestic | 30,000 | 3 Days / 2 Nights | `packages.html#swat-details` |
| Murree Family Tour | Domestic | 25,000 | 2 Days / 1 Night | `packages.html#murree-details` |
| Naran Kaghan Getaway | Domestic | 35,000 | 4 Days / 3 Nights | `packages.html#naran-details` |
| Dubai Explorer | International | 180,000 | 5 Days / 4 Nights | `packages.html#dubai-details` |
| Turkey Discovery | International | 250,000 | 7 Days / 6 Nights | `packages.html#turkey-details` |
| Maldives Luxury Escape | International | 320,000 | 5 Days / 4 Nights | `packages.html#maldives-details` |
| Makkah Umrah Package | Religious | 280,000 | 7 Days / 6 Nights | `packages.html#makkah-details` |
| Madinah Spiritual Journey | Religious | 260,000 | 7 Days / 6 Nights | `packages.html#madinah-details` |

---

## ITC Lab Concepts Demonstrated

- **Semantic HTML5:** `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<aside>`, `<figure>`, `<figcaption>`, `<footer>`.
- **Headings, Paragraphs & Divs:** Clean hierarchy (`<h1>` to `<h4>`), `<p>`, and structured `<div>` containers.
- **External CSS:** `css/style.css` linked on all four pages.
- **Inline CSS:** Tasteful inline `style="..."` examples (e.g., hero background image, eyebrow accents, highlight callout border, spacing).
- **Images with Alt Text:** Local relative paths (`images/...`) with descriptive `alt` text on every image.
- **Hyperlinks & Anchor Navigation:** Relative page links (`index.html`, `packages.html`, `about.html`, `contact.html`), clickable package cards linking to detailed sections (`#hunza-details`, etc.), and category jump links (`#domestic`, `#international`, `#religious`).
- **Ordered & Unordered Lists:** `<ol>` for the 4-step planning guide on `about.html`; `<ul>` for navigation, footer links, and package facility highlights.
- **HTML Tables:** Package Comparison Table on `packages.html` and Sample Office Hours table on `contact.html`.
- **HTML5 Form Validation:** Contact inquiry form using `required`, `type="email"`, `type="tel"`, `minlength`, and `pattern` attributes without JavaScript.
- **Pure CSS Interactivity & Responsive Layouts:** CSS Flexbox, CSS Grid, hover effects, `:target` highlight on selected detail cards, media queries, and a checkbox-based mobile navigation menu.

---

## How to Run Locally

1. Open the `Wander_WiseTravels_website` folder.
2. Double-click `index.html` to open it directly in any modern browser (Chrome, Edge, Firefox, Safari).
3. All navigation, package card links, tables, and CSS layouts work locally with zero server or JavaScript required.

---

## Limitations & Academic Disclaimers

- **No Backend / Server Submission:** The Contact & Inquiry form uses HTML5 browser validation only. No emails are sent and no database is connected.
- **Placeholder Details:** Contact phone numbers, email addresses, office addresses, social media badges, and customer testimonials are fictional sample placeholders.
- **Illustrative Pricing:** All PKR rates, durations, and itinerary highlights are sample data only and do not represent live commercial tour offers.
- **Offline Fonts:** Google Fonts (`Playfair Display` and `Plus Jakarta Sans`) are linked optionally; if viewed offline, the browser automatically falls back to `Georgia` and `Segoe UI`.
