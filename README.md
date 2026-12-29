# WanderWise Travels — Travel & Tour Packages Catalogue Website

**Tagline:** *Your Journey, Our Responsibility.*  
**Purpose:** University ITC Lab Project (Built with pure HTML5, CSS3, and Vanilla JavaScript — no frameworks).

---

## Project Overview

WanderWise Travels is a responsive, multi-page travel agency catalogue website showcasing **10 sample tour packages** across **Domestic**, **International**, and **Religious** categories. All package prices, durations, facilities, testimonials, and contact details are **illustrative / fictional** for academic demonstration.

---

## Folder Structure

```text
WanderWise_Travels/
├── index.html          # Home page (Hero, Categories, Featured Tours, Why Choose Us, Testimonials)
├── packages.html       # Complete 10-package catalogue with JS filtering & details modal
├── about.html          # Company intro, mission, vision, services & destination gallery
├── contact.html        # Demo contact info + JS-validated booking inquiry form
├── css/
│   └── style.css       # External stylesheet (CSS Variables, Flexbox, Grid, Responsive queries)
├── js/
│   └── script.js       # Mobile menu, category filter, URL query handling, modal, form validation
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

| Package | Category | Sample Price (PKR) | Sample Duration |
|---|---|---:|---|
| Hunza Valley Adventure | Domestic | 45,000 | 5 Days / 4 Nights |
| Skardu Explorer | Domestic | 55,000 | 6 Days / 5 Nights |
| Swat Valley Escape | Domestic | 30,000 | 3 Days / 2 Nights |
| Murree Family Tour | Domestic | 25,000 | 2 Days / 1 Night |
| Naran Kaghan Getaway | Domestic | 35,000 | 4 Days / 3 Nights |
| Dubai Explorer | International | 180,000 | 5 Days / 4 Nights |
| Turkey Discovery | International | 250,000 | 7 Days / 6 Nights |
| Maldives Luxury Escape | International | 320,000 | 5 Days / 4 Nights |
| Makkah Umrah Package | Religious | 280,000 | 7 Days / 6 Nights |
| Madinah Spiritual Journey | Religious | 260,000 | 7 Days / 6 Nights |

---

## ITC Lab Concepts Demonstrated (Viva Guide)

- **Semantic HTML5:** `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<aside>`, `<figure>`, `<figcaption>`, `<footer>`.
- **External CSS:** `css/style.css` linked on all four pages.
- **Inline CSS:** Tasteful inline `style="..."` examples (e.g., hero background image, highlighted callout borders, spacing accents).
- **Headings, Paragraphs & Divs:** Proper hierarchy (`<h1>` to `<h3>`), `<p>`, and structured `<div>` containers.
- **Images with Alt Text:** Local relative paths (`images/...`) with descriptive `alt` text on every image.
- **Anchor Links:** Working navigation across all four pages, plus query-string deep links (`packages.html?category=domestic`, `contact.html?package=...`).
- **CSS Flexbox:** Navigation bar, hero buttons/stats, filter bar, card footers, testimonial authors, and footer bottom bar.
- **CSS Grid:** Category strip, featured destinations, 10-package catalogue grid, Why Choose Us grid, testimonials, services, gallery, contact two-column layout, and footer columns.
- **Responsive Design:** Media queries for tablet (`<= 1024px`) and mobile (`<= 768px`), including a hamburger menu toggle.
- **Vanilla JavaScript:** Category filtering, live package count, interactive package details modal (`Escape` and backdrop close), package dropdown pre-selection from URL, and contact form validation with safe HTML escaping.

---

## How to Run Locally

1. Open the `WanderWise_Travels` folder.
2. Double-click `index.html` to open it directly in any modern browser (Chrome, Edge, Firefox, Safari).
3. **Optional (Recommended for VS Code):** Install the **Live Server** extension, right-click `index.html`, and select **Open with Live Server**.

---

## Limitations & Academic Disclaimers

- **No Backend / Server Submission:** The Contact & Inquiry form validates inputs locally with JavaScript and displays a simulated success message. No emails are sent and no database is connected.
- **Placeholder Details:** Contact phone numbers, email addresses, office addresses, social media links, and customer testimonials are fictional sample placeholders.
- **Illustrative Pricing:** All PKR rates, durations, and itinerary highlights are sample data only and do not represent live commercial tour offers.
- **Offline Fonts:** Google Fonts (`Playfair Display` and `Plus Jakarta Sans`) are linked optionally; if viewed offline, the browser automatically falls back to `Georgia` and `Segoe UI` cleanly.
