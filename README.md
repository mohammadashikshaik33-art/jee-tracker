# JEE Aspirant Tracker 🎯

A production-grade personal productivity OS for JEE 2027 aspirants.
Built with Next.js 14, TailwindCSS, Framer Motion, and Recharts.
All data is stored locally in your browser (localStorage) — no backend needed.

---

## ✨ Features

- **Dashboard** — Daily log, productivity score, weekly study bar chart, live clock
- **Timetable** — Create/edit/delete time blocks with completion tracking
- **Analytics** — Weekly overview, heatmap, subject radar, mock score trend, habit consistency
- **Habit Tracker** — Daily habits with streaks, 30-day heatmaps, achievement badges
- **Subjects** — Physics/Chemistry/Maths with radar charts, weak chapter tracker, confidence sliders
- **Study Session** — Pomodoro timer with fullscreen focus mode, session logging

---

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation

```bash
# 1. Install dependencies
npm install

# 2. Start the development server
npm run dev

# 3. Open in browser
# http://localhost:3000
```

### Build for production

```bash
npm run build
npm start
```

---

## 📁 Folder Structure

```
jee-aspirant-tracker/
├── app/
│   ├── globals.css          # Design tokens, global styles
│   ├── layout.tsx           # Root layout with sidebar + topbar
│   ├── page.tsx             # Dashboard
│   ├── timetable/page.tsx   # Timetable CRUD
│   ├── analytics/page.tsx   # Charts & analytics
│   ├── habits/page.tsx      # Habit tracker
│   ├── subjects/page.tsx    # Subject performance
│   └── study-session/page.tsx # Pomodoro + sessions
│
├── components/
│   ├── layout/
│   │   ├── Sidebar.tsx      # Nav sidebar (desktop + mobile drawer)
│   │   └── TopBar.tsx       # Top header with clock
│   └── ui/
│       ├── StatsCard.tsx    # Animated stat card
│       └── ProgressRing.tsx # SVG progress ring
│
├── hooks/
│   ├── useLocalStorage.ts   # Generic localStorage hook
│   ├── useAppData.ts        # Central data management hook
│   └── useTimer.ts          # Pomodoro timer logic
│
├── lib/
│   ├── utils.ts             # Utility functions
│   └── mockData.ts          # Initial/seed data + quotes
│
└── types/
    └── index.ts             # TypeScript interfaces
```

---

## 🎨 Design System

| Token | Value |
|-------|-------|
| Background | `#060B18` |
| Surface | `#0D1527` |
| Card | `#111E33` |
| Indigo | `#6366F1` |
| Emerald | `#10B981` |
| Amber | `#F59E0B` |
| Cyan | `#06B6D4` |
| Display Font | Sora |
| Body Font | DM Sans |
| Mono Font | JetBrains Mono |

---

## 📦 Tech Stack

- **Next.js 14** (App Router)
- **React 18** with TypeScript
- **TailwindCSS** for styling
- **Framer Motion** for animations
- **Recharts** for all charts
- **Lucide React** for icons
- **date-fns** for date utilities
- **localStorage** for persistence (no backend)

---

## 🔧 Customization

Edit `lib/mockData.ts` to:
- Change your name
- Modify habits list
- Adjust initial subject data

Edit `tailwind.config.js` to:
- Change the color palette
- Add custom animations

---

## JEE 2027 Countdown
The sidebar shows your live countdown to **April 5, 2027** (approximate JEE Advanced date).

---

Made with ❤️ for JEE aspirants who want to study smarter.
