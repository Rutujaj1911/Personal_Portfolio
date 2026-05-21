# Rutuja Jadhav — Portfolio Website

A modern, elegant, and fully responsive developer portfolio built with **React + Vite + Tailwind CSS**.

---

## 🚀 Tech Stack

- **React 18** — Component-based UI
- **Vite 5** — Lightning-fast build tool
- **Tailwind CSS 3** — Utility-first styling
- **Google Fonts** — Playfair Display + DM Sans + JetBrains Mono

---

## 📁 Folder Structure

```
rutuja-portfolio/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── Navbar.jsx        ← Sticky nav with hamburger menu
│   │   ├── Hero.jsx          ← Landing section with animations
│   │   ├── About.jsx         ← About me + stats
│   │   ├── Skills.jsx        ← Technical skills grouped by category
│   │   ├── Experience.jsx    ← Work history timeline
│   │   ├── Projects.jsx      ← Portfolio projects
│   │   ├── Education.jsx     ← Academic background
│   │   ├── Contact.jsx       ← Contact info + CTA
│   │   └── Footer.jsx        ← Footer with social links
│   ├── App.jsx               ← Root component
│   ├── main.jsx              ← ReactDOM entry point
│   └── index.css             ← Tailwind directives + custom styles
├── index.html                ← HTML template with Google Fonts
├── vite.config.js            ← Vite configuration
├── tailwind.config.js        ← Tailwind configuration + custom theme
├── postcss.config.js         ← PostCSS configuration
├── package.json              ← Dependencies
└── README.md                 ← This file
```

---

## ⚡ Quick Start

### 1. Install dependencies
```bash
npm install
```

### 2. Start development server
```bash
npm run dev
```
Open `http://localhost:5173` in your browser.

### 3. Build for production
```bash
npm run build
```

### 4. Preview production build
```bash
npm run preview
```

---

## 🎨 Design System

| Token | Value |
|---|---|
| **Primary** | `#C84B7A` (Rose) |
| **Accent** | `#D4A017` (Gold) |
| **Background** | `#FAF7F2` (Cream) |
| **Dark** | `#1A1A2E` (Charcoal) |
| **Display Font** | Playfair Display |
| **Body Font** | DM Sans |
| **Code Font** | JetBrains Mono |

---

## 📦 Deploy Options

### Vercel (Recommended — Free)
1. Push to GitHub
2. Go to [vercel.com](https://vercel.com) → Import project → Done!

### Netlify
1. `npm run build`
2. Drag & drop the `dist/` folder to [netlify.com/drop](https://app.netlify.com/drop)

### GitHub Pages
1. Install: `npm install gh-pages --save-dev`
2. Add to `package.json`: `"homepage": "https://Rutujaj1911.github.io/portfolio"`
3. Add scripts: `"predeploy": "npm run build"`, `"deploy": "gh-pages -d dist"`
4. Run: `npm run deploy`

---

## ✏️ Customization

To update your info, edit the data in each component:
- **Personal info / links** → `Hero.jsx`, `Contact.jsx`
- **About text** → `About.jsx`
- **Skills** → `Skills.jsx` (skillGroups array)
- **Work experience** → `Experience.jsx` (experiences array)
- **Projects** → `Projects.jsx` (projects array)
- **Education** → `Education.jsx`

---

Made with ❤️ for Rutuja Jadhav
