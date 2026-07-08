# Premium Hospital & Diagnostic Center Frontend Demo

A state-of-the-art, responsive, clinical frontend website designed for a corporate Hospital & Diagnostic Center.

## Technology Stack & Design Highlights
- **Architecture**: Vanilla HTML5, CSS3 Custom Properties (CSS variables), and modern ES6 JavaScript. No heavy framework dependencies.
- **Styling**: Modern, premium, mobile-first design system utilizing:
  - Curated HSL medical palettes (Sapphire Blue and Emerald Green).
  - Glassmorphic panels featuring backdrop-filters, rounded corners, and soft radial shadows.
  - Interactive smooth micro-animations on mouse-hover and screen entry scroll-reveals.
- **Iconography**: Scalable vector icons powered by [Lucide Icons](https://lucide.dev/).
- **Aesthetic Media**: AI-generated photorealistic medical assets depicting high-tech pathology laboratory lines, sonography scanners, and professional doctor portraits.
- **SEO & Accessibility**: Structured HTML5 tags (`<header>`, `<nav>`, `<main>`, `<footer>`), responsive viewport tags, unique ids, and explicit ARIA descriptors.

## Core Features
1. **Light & Dark Mode**: Persistent theme switcher reading user preference from `localStorage`.
2. **Pathology Live Search**: Filter 10+ medical tests instantly by typing keywords or toggling category tags (Thyroid, Diabetes, Liver, Kidney, etc.) on `tests.html`.
3. **Responsive Carousels**: Custom touch/click-drag-friendly sliders showing OPD Doctors, Health Packages, and Patient Testimonials.
4. **Interactive Booking Cart**: A client-side diagnostics basket storing selected tests/packages in `sessionStorage` and syncing real-time badges and invoice amounts on `appointment.html`.
5. **OPD Doctor Slot Visualizer**: Visual slots displaying consultations schedules and availability times on `doctors.html`.
6. **Dynamic Routing**: Automatic selection of doctors or health packages via URL queries (e.g. `appointment.html?doctor=jenkins` or `appointment.html?package=executive`).

## Directory Structure
```
hospital-demo/
├── index.html          # Landing Homepage
├── about.html          # Corporate background, values & director boards
├── tests.html          # Pathology tests live catalog search
├── packages.html       # Diagnostic health checkup packages details
├── sonography.html     # Ultrasound & vascular Doppler scan services
├── doctors.html        # Outpatient (OPD) Doctors registry & slot grids
├── contact.html        # Locational details & inquiry forms
├── login.html          # Patient and Staff portal access portals
├── appointment.html    # Booking wizard & checkout diagnostics cart
├── css/
│   ├── style.css       # Design tokens, global reset, layouts & headers
│   ├── responsive.css  # Mobile first media query overrides
│   └── animation.css   # Scroll triggers, pulses & infinite slides
├── js/
│   ├── app.js          # Sticky headers, FAQ accordions, counters & carts
│   ├── slider.js       # Testimonials & scroll sliders
│   ├── search.js       # Client side catalog filtering
│   └── theme.js        # Light/dark mode persistent logic
└── assets/             # AI generated images, medical icons & vector logo
```

## Running the Project
Since this is a client-side project, you can launch the demo using one of these options:
1. **Direct Preview**: Double-click [index.html](file:///c:/Users/DELL/OneDrive/Desktop/web/NewH/hospital-demo/index.html) to open the landing page directly in your browser.
2. **Local Web Server**: Open a terminal inside the `hospital-demo` folder and execute:
   - Python: `python -m http.server 3000` (Access at `http://localhost:3000`)
   - Node: `npx live-server` or `npm install -g serve && serve`
   - VS Code: Install the **Live Server** extension and click "Go Live" at the bottom right.
