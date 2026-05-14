# Theme Switcher App

## Author
- Eric Cashman
- AD312

## Description
This project demonstrates how to build a **Global Theme/Dark Mode Switcher** using the 
**React Context API**. In modern web development, dark mode is a standard feature that 
requires a global state accessible by every component — from the background color of the 
page to the text color of a tiny button.

This app uses `createContext()` and `useContext()` to manage a "Light" vs "Dark" theme 
across the entire application without prop drilling.

---

## The Problem Without Context
Without the Context API, theme state would need to be passed as props through every 
component in the tree:

```jsx
<App theme={theme} toggleTheme={toggleTheme}>
  <Navbar theme={theme} toggleTheme={toggleTheme} />
    <MainContent theme={theme} />
```

---

## The Solution (Context API)
With the Context API, any component can access the theme directly:

```jsx
const { theme, toggleTheme } = useContext(ThemeContext);
```

---

## Features
- Global theme state managed via `ThemeContext`
- Toggle between ☀️ Light Mode and 🌙 Dark Mode
- Dynamic CSS classes applied to the entire app based on theme
- Button icon and text update based on current theme (`☀️ / 🌙`)
- Smooth transition animation between themes
- All components update simultaneously when theme changes

---

## Tech Stack
- [React](https://react.dev/) (v18+)
- [Vite](https://vitejs.dev/) (Build tool with HMR)
- JavaScript (JSX)
- CSS

---

## Project Structure
theme-switcher-app/
├── public/
├── src/
│   ├── components/
│   │   ├── ThemeSwitcher.jsx   # Toggle button (uses context)
│   │   ├── Navbar.jsx          # Top navigation bar
│   │   └── MainContent.jsx     # Main page content (uses context)
│   ├── ThemeContext.jsx        # createContext(), ThemeProvider, toggleTheme
│   ├── App.jsx                 # Wraps app in ThemeProvider, applies theme class
│   ├── App.css                 # Light and dark mode styles
│   └── main.jsx                # React DOM entry point
├── index.html
├── package.json
└── README.md

---

## How to Run

### Prerequisites
- [Node.js](https://nodejs.org/) (v16 or higher)
- npm (comes with Node.js)

### Installation & Setup

1. **Clone the repository:**
```bash
git clone https://github.com/ERIC-CASHMAN/theme-switcher-app.git
```

2. **Navigate into the project directory:**
```bash
cd theme-switcher-app
```

3. **Install dependencies:**
```bash
npm install
```

4. **Start the development server:**
```bash
npm run dev
```

5. **Open your browser and visit:**
http://localhost:5173
---

## Component Breakdown

### `ThemeContext.jsx`
- Initializes the context using `createContext()`
- `ThemeProvider` holds the `theme` state (`"light"` or `"dark"`)
- Provides `toggleTheme` function that switches between the two themes
- Exports both `ThemeContext` and `ThemeProvider`

### `App.jsx`
- Wraps the entire app inside `<ThemeProvider>`
- Uses `useContext()` to read the current theme
- Applies `.light-mode` or `.dark-mode` CSS class to the root div

### `ThemeSwitcher.jsx`
- Consumes `ThemeContext` via `useContext()`
- Renders a button that calls `toggleTheme` on click
- Displays ☀️ Light Mode or 🌙 Dark Mode based on current theme

### `Navbar.jsx`
- Renders the app title and the `ThemeSwitcher` button
- Styled differently in light vs dark mode via CSS classes

### `MainContent.jsx`
- Consumes `ThemeContext` via `useContext()`
- Displays current theme status and app information
- Updates its appearance automatically when theme changes

---

## How the Theme Toggle Works
User clicks button
↓
toggleTheme() fires in ThemeContext
↓
useState switches "light" → "dark" (or vice versa)
↓
ThemeContext.Provider passes new value to all consumers
↓
App.jsx applies .dark-mode or .light-mode class to root div
↓
CSS updates the entire page appearance instantly
---

## Test Cases

### Normal Cases

| # | Test Case | Steps | Expected Result |
|---|-----------|-------|-----------------|
| 1 | Default light mode | Load the app | Background is light, button shows 🌙 Dark Mode |
| 2 | Switch to dark mode | Click the toggle button once | Entire app switches to dark, button shows ☀️ Light Mode |
| 3 | Switch back to light | Click the toggle button again | App returns to light mode, button shows 🌙 Dark Mode |

### Edge Cases

| # | Test Case | Steps | Expected Result |
|---|-----------|-------|-----------------|
| 4 | Rapid clicking | Click the button 10+ times quickly | App does not crash; ends on a valid theme state |
| 5 | Theme persists on scroll | Switch to dark mode, scroll down the page | Theme remains dark while scrolling |
| 6 | All components update | Click the toggle button | Navbar AND MainContent both update simultaneously |

---

## Key Concepts Demonstrated

| Concept | Location |
|---------|----------|
| `createContext()` | `ThemeContext.jsx` |
| `useState` for theme management | `ThemeContext.jsx` |
| `useContext()` hook | `ThemeSwitcher.jsx`, `MainContent.jsx`, `App.jsx` |
| Dynamic CSS class switching | `App.jsx` |
| Ternary operator for conditional UI | `ThemeSwitcher.jsx` |
| Global state without prop drilling | Entire component tree |