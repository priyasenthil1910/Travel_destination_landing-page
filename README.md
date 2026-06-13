# Travel Destination Landing Pages (Santorini & Bali)

### Cognifyz Full Stack Development Internship — Task 3 Submission
A premium, modern, and visually stunning responsive landing page showcase built utilizing **HTML5, CSS3, Bootstrap 5, and JavaScript**. This project demonstrates responsive frontend development skills, modern UI design conventions (glassmorphic cards, custom scrollbar styling, fluid templates), interactive components, and high-performance layout rendering.

---

## 🚀 Live Demo & Visuals

The project features two standalone premium landing page experiences designed to encourage user exploration and booking conversions:
1. **Santorini, Greece (`index.html`)**: Features an elegant, deep Aegean-blue and gold-sand aesthetic with cliffside sun decks, luxury yachts, and volcanic caldera tours.
2. **Bali, Indonesia (`bali.html`)**: Features a luxurious, tropical-emerald and sunset-gold aesthetic with misty volcano peaks, rainforest canyon retreats, and temple purification tours.

---

## 🛠️ Tech Stack & Dependencies

- **HTML5**: Semantic tags (nav, header, section, footer) for structure and SEO crawl optimization.
- **CSS3 (Custom Style Sheets)**: Bespoke responsive grids, theme styling variables, glassmorphic layout rules (`backdrop-filter`), and GPU hardware-accelerated scroll animations.
- **Bootstrap 5 (v5.3.2 via CDN)**: Leveraged for responsive columns, utility helpers, hamburger collapsed navbars, modals, and sliding review carousels.
- **JavaScript (Vanilla ES6+)**: Interactive counters, real-time pricing estimator formulas, category filters, lightbox visualizer bindings, form validations, and scroll observers.
- **Icon Libraries**: Bootstrap Icons & FontAwesome (v6.4.2) CDNs.

---

## 📁 Repository Folder Structure

```text
travel-destination-website/
├── index.html                  # Santorini Landing Page (Bootstrap 5)
├── bali.html                   # Bali Landing Page (Bootstrap 5)
├── README.md                   # Complete Repository Documentation
│
├── css/                        # Custom Stylesheets
│   ├── styles.css              # Custom styles for Santorini
│   └── bali.css                # Custom luxury styles for Bali
│
├── js/                         # Script Files
│   ├── app.js                  # Interface logic for Santorini
│   └── bali.js                 # Interface logic for Bali
│
└── images/                     # Local Graphic Assets
    ├── hero_santorini.png      # Santorini Sunset Cover
    ├── attraction_oia.png      ...
    ├── attraction_caldera.png
    ├── attraction_beach.png
    ├── gallery_streets.png
    ├── gallery_food.png
    └── bali/                   # Subdirectory for Bali Assets
        ├── hero_bali.png       # Pura Ulun Danu Temple
        ├── attraction_terraces.png
        ├── attraction_uluwatu.png
        ├── attraction_batur.png
        ├── gallery_waterfall.png
        └── gallery_villa.png
```

---

## 🌟 Key Features Implemented

1. **Frosted Glass Sticky Header Navbar**: Binds scroll triggers to shift from transparent to a blur matted background panel. Leverages Bootstrap ScrollSpy to dynamically highlight menu links matching active section viewports.
2. **Dynamic Hero Background Animations**: Keyframe-driven `zoomBg` Ken Burns zoom effects scale images by 8% over 25 seconds without layout shifts. Sequential delays fade header text and CTAs smoothly.
3. **Interactive 3D Hover Cards**: Attractions utilize a vertical translate (10px) offset on hover, with a caption slide-up reveal and background zoom.
4. **Live Booking Price Estimator**: Integrated counters and checkboxes inside the booking modal. Recalculates package base costs and per-person/flat-rate enhancements dynamically in real-time.
5. **Categorized Photo Gallery & Lightbox**: A tagged grid showing nature, architecture, and luxury. Allows filters to hide/show images with transitions, and binds image clicks to a full-viewport lightbox overlay.
6. **Form Validation Feedback**: Binds Bootstrap validation classes. Prevents submitting incomplete fields, checks email patterns, limits date selections to future days, and fires green toasts upon validated submissions.

---

## ⚡ Performance Optimization Strategies

To ensure production-grade page rendering speeds and score high on web vital tests, the following optimizations were applied:

### A. Critical Path Rendering
- **Preconnect Link Hints**: Added preconnect hints to `<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>` inside the HTML headers to perform early DNS lookups.
- **Eliminated Import Chaining**: Moved render-blocking `@import` font tags out of the stylesheets and loaded Google Fonts in parallel directly in the HTML `<head>`.

### B. Asset Loading Attributes
- **Largest Contentful Paint (LCP) Boost**: Tagged hero background cover images as `loading="eager"` with `fetchpriority="high"` to force initial render cycle loads.
- **Lazy Loading Offscreen Assets**: Placed `loading="lazy"` on all secondary fold assets (thumbnails, avatars, maps) to defer loading until scrolled into focus.

### C. GPU hardware-accelerated Animations
- Converted animation transforms from 2D coordinates (`translateY`) to GPU composited 3D spaces (`translate3d(0, Y, 0)`).
- Declared `will-change: transform, opacity;` properties on reveal elements to instruct browser composite layouts to pre-render animated layers, maintaining a stable 60 FPS refresh rate.

### D. Scrollspy and Navigation Offsets
- Set `scroll-margin-top: 85px` on section elements so that clicking navigation targets scrolls header tags exactly below the sticky navbar.

---

## ⚙️ Installation & Local Run Steps

1. **Clone the Repository**:
   ```bash
   git clone https://github.com/yourusername/travel-destination-website.git
   ```
2. **Navigate into Directory**:
   ```bash
   cd travel-destination-website
   ```
3. **Run Locally**:
   - Open `index.html` or `bali.html` directly in your web browser.
   - Alternatively, serve via a local developer server (e.g. VS Code Live Server extension, or Python command `python -m http.server 8000`).

---

## 🎓 Internship Learning Outcomes

- Learned to build clean layout grids combining custom CSS classes with responsive Bootstrap utilities.
- Mastered client-side interaction events, counters, and mathematical calculations in Vanilla JS.
- Learned performance optimizations including preconnections, lazy asset loads, FCP acceleration, and GPU transform acceleration.
- Gained experience using Intersection Observers for viewport-revealed scroll animations.
