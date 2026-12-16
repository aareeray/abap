# Northstar ABAP · SAP ABAP & S/4HANA Learning

**Northstar ABAP** is a structured 6-month SAP ABAP developer learning platform covering Classic ABAP, DDIC, Open SQL, ALV, Object-Oriented ABAP, CDS View Entities, RAP, OData V4, and ABAP Cloud. Designed with a pure black canvas, ember orange (`#E8602E`) and mint (`#1ED18C`) accents, Figma-style selection highlights, macOS-chrome module cards, a warm `#FFF3EF` portfolio contrast section, and an interactive Lesson & Code Explorer with local progress tracking.

---

## Screenshots

### Hero, Figma Highlight Box & Bento Showcase
![Northstar ABAP Hero and Bento Showcase](screenshots/hero-bento-showcase.png)

### 6-Month Curriculum & macOS-Chrome Module Cards
![Northstar ABAP Curriculum Cards](screenshots/curriculum-macos-cards.png)

### Portfolio Projects (`#FFF3EF`) & Comparison Grid
![Portfolio Projects and Comparison](screenshots/projects-and-comparison.png)

---

## Key Features

- **6-Month Curriculum (`40` Lessons):**
  - `Month 1`: ABAP Foundations & ERP Core
  - `Month 2`: ABAP Dictionary, Open SQL & ALV
  - `Month 3`: Object-Oriented ABAP & Enhancements
  - `Month 4`: Core Data Services (CDS) & Views
  - `Month 5`: RAP, Behavior Definitions & OData V4
  - `Month 6`: ABAP Cloud, Git & Interview Prep
- **Interactive Lesson & Code Explorer Modal:** Click any module card to view real ABAP code snippets, check off completed lessons (`localStorage` persisted), and watch your progress update live in the navbar (`#nav-progress-chip`).
- **Flagship Portfolio Projects:** *Classic ABAP Order Monitor* (`Open SQL`, `DDIC`, `ALV`, `ABAP OO`) and *Modern S/4HANA Request App* (`CDS View Entities`, `RAP`, `OData V4`, `Fiori Elements`).
- **Responsive Layout:** Verified zero horizontal overflow across desktop (`1440px`) and mobile (`375px`) viewports.

---

## Design System

- **Typography:** `Space Grotesk` (display headings), `Manrope` (UI & body), and `JetBrains Mono` (ABAP code snippets & progress badges).
- **Color Palette:**
  - Canvas: `#000000`
  - Ember Orange Accent: `#E8602E` (`#4B1E0E` pill surfaces)
  - Mint Emerald Accent: `#1ED18C`
  - Warm Contrast Break: `#FFF3EF`

---

## Project Structure

```text
northstar-abap/
├── index.html          # Main Northstar ABAP layout
├── styles.css          # Dark/Ember/Mint/Peach design system & responsive grids
├── app.js              # 6-month curriculum data, filters, modal & progress tracker
├── server.py           # Python multi-threaded local HTTP server (--port support)
├── start.bat           # Windows quick launcher
└── screenshots/        # Desktop (1440x900) screenshots
```

---

## Run Locally

### Prerequisites
- **Python 3.8+**

### Start the Server
```bash
python server.py --port 3180
```
*(Or omit `--port` to default to `http://localhost:8000`.)*

Then open **[http://localhost:3180](http://localhost:3180)** in your browser.
