# ⚜️ Nutrition Bank — Premium Luxury Digital Product Template

Welcome to the **Nutrition Bank** e-commerce brand experience. Built with a flawless cinematic approach for luxury wellness, nutritional supplements, and premium functional beverages, this website has been engineered to feel clean, exclusive, and expensive.

This codebase is clean, completely sanitized of private user credentials, and ready to be loaded as a **premium digital product template** that you can sell instantly on Gumroad, Etsy, Shopify, or any digital product platform.

---

## ✨ Craftsmanship & Premium Features

This template is crafted with an "old money" luxury aesthetic, utilizing:
*   **Locomotive-like Cinematic Scroll Experience:** Fluid layouts built with meticulous modern CSS and responsive scroll mechanics.
*   **GSAP & Framer Motion Parallax:** Premium micro-interactions, smooth image transitions, and elegant staggered entrance animations on text and visual containers.
*   **Elegant Editorial Typography:** Paired using premium serif headings for visual weight, custom-spaced monospace counters, and deep charcoal/matte black backgrounds.
*   **High-End Product Photography:** Modern layout displays showcasing clean bottle mockups with vibrant fluid physics.
*   **Fully Modular Codebase:** Clean Separation of Concerns (React, TypeScript, styled with Tailwind CSS).

---

## 📂 Folder Structure

```bash
├── src/
│   ├── App.tsx             # Root Application Structure & Assembly 
│   ├── components/         # Highly-optimized, individual sections
│   │   ├── Navbar.tsx      # Premium Floating Navigation Header
│   │   ├── HeroSection.tsx # Immersive visual introductory header
│   │   ├── ProductSection.tsx # Cinematic grid showing core premium lines
│   │   ├── ScrollAdventure.tsx # Split-half interactive section
│   │   ├── StickyFeatureSection.tsx # Detailed horizontal scroll features
│   │   ├── CategoryList.tsx # Styled organic grid for dietary needs
│   │   ├── BlogSection.tsx # Scientific Journal layout with clean hover effects
│   │   ├── FaqSection.tsx  # Styled luxury accordion 
│   │   └── Footer.tsx      # Comprehensive corporate sitemap footer
│   ├── data.ts             # CENTRAL DATA BANK: All text, products, features, & images
│   ├── types.ts            # Global Type Definitions
│   └── index.css           # Global custom CSS styles (Tailwind imports and customized fonts)
├── public/                 # Static Assets and Public Resources
├── package.json            # Safe dependency definitions and script commands
├── tsconfig.json           # TypeSafe strict TypeScript configuration
└── vite.config.ts          # Optimised Vite bundler settings
```

---

## 🛠️ Step-by-Step Setup Guide

To run this product on your local computer or launch your custom online store, follow these simple steps:

### 1. Prerequisites
Ensure you have **Node.js** (v18 or higher recommended) installed on your system. You can download it for free from [nodejs.org](https://nodejs.org/).

### 2. Installation
Open your terminal inside this project folder and install the production-grade dependencies:
```bash
npm install
```

### 3. Local Development Server
Launch the superfast Vite environment to see your store live locally on port `3000`:
```bash
npm run dev
```
Now, open your browser and head to: `http://localhost:3000`

### 4. Compiling a Production Build
To export a highly-optimized, minified bundle ready for live hosting:
```bash
npm run build
```
This produces a compiled folder named `/dist` containing lightweight static HTML, CSS, and JS files.

---

## 🎨 Fast Customization Guide

All brand data (logos, drink products, journal articles, colors, and scientific plans) is central and isolated in the `/src/data.ts` file. **You do not need to rewrite complex code components to launch your own brand.** 

Open `/src/data.ts` and modify these objects to make the store completely yours:

*   **To change products/drinks:** Find the `drinks` array in `data.ts`. Modify the `name`, `category`, `imageUrl`, list of `ingredients`, and `accentColor` values.
*   **To change scientific articles:** Find the `articles` array. Change titles, dates, descriptions, and categories.
*   **To change brand sections:** Alter individual copy blocks dynamically to match any premium product (e.g. skin cosmetics, artisan perfumes, coffee beans, luxury apparel).

---

## 🌐 Secure Deployment Options

Because this template is built as a highly performant Single Page Application (SPA), you can host it for free or low costs across any modern platform in minutes:

*   **Vercel / Netlify:** Connect your GitHub repository to Vercel or Netlify. It will auto-detect Vite and compile `npm run build` with the output directory set to `dist`.
*   **GitHub Pages:** You can use simple action workflows to publish directly.
*   **Any Web Hosting (cPanel / Bluehost):** Drag and drop the compiled files inside your `/dist` folder directly into your hosting's `public_html` directory.

---

## 🛡️ Privacy & Security Guarantee

*   **No API Leakage:** There are **zero** credentials, keys, database secrets, or personal emails hardcoded inside this template.
*   **Safe environment configuration:** Standard local variables are declared in `.env.example`, safeguarding you and your customers.
*   **Client-side Speed:** Fully functional without requiring database subscriptions or backend maintenance.
