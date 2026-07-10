# 🛒 Grocify

A premium, highly interactive, and pixel-perfect e-commerce grocery storefront built with a modern full-stack ready React architecture, styled with cutting-edge **Tailwind CSS v4.3**, and powered by a centralized **Redux Toolkit** architecture.

![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Tailwind CSS v4.3](https://img.shields.io/badge/Tailwind_CSS_v4.3-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)
![Redux Toolkit](https://img.shields.io/badge/Redux_Toolkit-764ABC?style=for-the-badge&logo=redux&logoColor=white)
![React Router v6](https://img.shields.io/badge/React_Router_v6-CA4245?style=for-the-badge&logo=react-router&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-green.svg?style=for-the-badge)

---

## ✨ Features

- **⚡ Fluid Dynamic Routing:** Powered by `react-router-dom` for instantaneous, zero-refresh layout transitions across all main architectural views.
- **💚 Integrated Redux Global State:** Centralized global management across all application flows:
  - Dynamic **Global Cart Slice** tracking unit additions, quantities, live subtotals, item adjustments, and empty states.
  - Interactive **Wishlist (Liked Products) Slice** providing instantaneous updates and cross-functional transfer to the shopping cart.
  - Synchronized global badges tracking live aggregate counts instantly within the Header navigation.
- **🎨 Tailwind CSS v4.3 Structural Core:** Built completely around modern structural utility paradigms, declarative custom design values, and absolute pixel-perfect desktop and mobile-first responsiveness.
- **🔍 Active Global Search Engine:** Seamless input dispatch hookup linked directly to the application's global state infrastructure.
- **✨ Micro-Interactions & Fluid Motion:** Smooth user interface feedback via custom structural CSS hover states, transitions, and native viewport reveals.

---

## 📂 Project Architecture

```text
src/
├── assets/             # Shared public static graphical assets & branding
├── components/         # Atomic modular design units (Navbar, Footer, Search)
├── context/ / store/   # Redux Toolkit global store configuration and feature slices
│   ├── store.js        # Configured central state coordinator
│   ├── cartSlice.js    # Comprehensive state tracking for inventory item selections
│   └── wishSlice.js    # Dedicated state management for liked items
├── pages/              # High-level full-bleed layout views
│   ├── Landing.jsx     # Hero presentations, categories, and promo components
│   ├── About.jsx       # Vision statements, values grids, and storytelling blocks
│   ├── Process.jsx     # Step-by-step visual supply chain & delivery timeline
│   ├── Contact.jsx     # Dynamic inquiry forms and direct visual map components
│   ├── Wishlist.jsx    # Custom grid showcasing aggregated liked elements
│   └── Cart.jsx        # Structural matrix detailing summaries and pricing formulas
├── App.jsx             # Main router declaration tree
└── main.jsx            # Application mount configuration

## 📦 Dependencies & Ecosystem
The application's core functionality relies on the following standard open-source stack packages:

react / react-dom — Component interface foundations.

@reduxjs/toolkit & react-redux — Predictable system-wide global state.

react-router-dom — Declarative client-side route tracking.

react-icons — Uniform scalable iconography sets.

tailwindcss (v4.3+) — High-fidelity theme styling framework.

