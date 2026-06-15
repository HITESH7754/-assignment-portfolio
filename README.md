# Aarav Sharma — GEMMA Clubs Student Portfolio

A complete, responsive student portfolio website built to satisfy the
"Website Developer – LMS" assignment brief. It is delivered as a static
HTML/CSS/JS site (the "Flight Log" design) that you can preview directly,
or use as the visual blueprint for a WordPress build.

## How to view it
Open `index.html` in any browser — no server or installation required.
Everything (styles, scripts, images, certificates, resume) is self-contained
in this folder.

## Folder structure
```
index.html              Main single-page site (all sections + nav)
css/style.css            Design tokens, layout, components, dark mode, responsive rules
js/script.js              Dark mode toggle, scroll reveals, animated stats,
                          skill bars, certificate lightbox, blog read-more,
                          mobile nav, demo contact form
assets/
  avatar.svg              Illustrated student portrait (placeholder — replace
                          with a real photo: assets/avatar.jpg + update index.html)
  hero-orbit.svg           Decorative hero illustration
  Aarav_Sharma_Resume.pdf  Downloadable one-page resume
  projects/                Illustrations for the 3 showcased projects
  certificates/            7 medal/certificate graphics for the gallery
```

## Sections included (mapped to assignment requirements)
1. Homepage — hero with photo, name, grade/school, intro quote, animated quick stats
2. About the Student — full name, DOB, grade, school, city/country, career goal, hobbies
3. Academic Performance — subject grade table + animated overall percentage ring
4. GEMMA Club Participation — 5 club cards with details
5. Competition Achievements — "trajectory" timeline of 5 results (gold/silver/bronze/finalist/participation)
6. Project Showcase — 3 project cards with descriptions and an award badge
7. Certificates Gallery — 7-item interactive lightbox gallery
8. Skills — animated bars for Academic / Technical / Soft skills
9. Student Blog — 3 full posts with expandable "Read more"
10. Testimonials — teacher and parent quotes
11. Contact — demo form, dummy email, social icons, location

## Bonus features implemented
- ✅ Animated statistics (count-up on scroll)
- ✅ Achievement timeline (trajectory/flight-path design)
- ✅ Interactive certificates gallery (click-to-enlarge lightbox)
- ✅ Downloadable resume (PDF)
- ✅ Video introduction section (placeholder card — drop in a real video/embed)
- ✅ Dark mode toggle (saved across visits)
- ⚙️ Custom theme — entire visual system is custom-built (not a default theme)

## Replacing placeholder content
- **Photo**: swap `assets/avatar.svg` reference in `index.html` (hero section,
  `<img class="hero-avatar">`) with a real photo file.
- **Certificates**: replace files in `assets/certificates/` with scanned
  certificates/medals (keep the same filenames, or update `data-full` and
  `src` attributes in the Certificates section of `index.html`).
- **Video**: replace the `.video-card` block with an `<iframe>` embed
  (e.g. YouTube) or an HTML5 `<video>` tag.
- **Contact form**: the form is front-end only. On WordPress, replace it
  with a plugin such as WPForms or Contact Form 7, or wire the existing
  markup to a form backend (e.g. Formspree) for a static host.

## Porting to WordPress
This design can be recreated in WordPress by:
- Using a lightweight, customizable theme (e.g. Astra, Blocksy, or a
  blank/starter theme) and pasting the CSS from `css/style.css` into the
  Additional CSS panel or a child theme `style.css`.
- Recreating each `<section>` as a page section using the block editor /
  page builder (rows + columns), translating the grids in `style.css`
  (`.club-grid`, `.project-grid`, `.cert-grid`, etc.) into equivalent
  column layouts.
- Using a gallery plugin with lightbox (e.g. Envira Gallery, or the core
  Gallery block) for the Certificates section, and a forms plugin for Contact.
- Adding the dark-mode toggle via a small custom HTML/JS block, reusing the
  logic in `js/script.js`.
