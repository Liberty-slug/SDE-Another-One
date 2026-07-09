# Drift — a focused, glassmorphic todo app

Built with React 19 + Vite, framer-motion, and lucide-react.

## Features
- Add, edit (double-click a task or use the pencil icon), complete, and delete tasks
- Categories with color coding, priority levels (high/medium/low), and due dates
- Search, status filter (all/active/completed), category filter, priority filter, and sorting
- Data persists to localStorage — refresh-safe
- Animated completion ring, checkbox micro-interactions, ambient drifting gradient background
- Responsive down to mobile, keyboard-focus visible, respects prefers-reduced-motion

## Run it

```bash
npm install
npm run dev
```

Then open the printed local URL (usually http://localhost:5173).

## Build for production

```bash
npm run build
npm run preview
```

## Project structure

```
src/
  components/       UI building blocks (each with a co-located .module.css)
  hooks/
    useLocalStorage.js
  utils/
    constants.js     priorities, category palette, date helpers
  App.jsx            state + filtering/sorting logic
  index.css           design tokens (colors, type, radii) + global resets
```
