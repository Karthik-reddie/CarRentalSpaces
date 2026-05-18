# Light And Dark Theme

## Purpose

The theme toggle now produces a visible light mode instead of only storing a preference.

## What It Does

- Stores the selected theme in LocalStorage.
- Applies `dark` or `light` classes to the document root.
- Adds light-mode overrides for dark Tailwind utility classes used across the app.
- Updates backgrounds, text, borders, and form fields in light mode.

## Main Files

- `src/context/ThemeContext.jsx`
- `src/index.css`
- `src/components/Navbar.jsx`

## User Impact

Users can switch between dark and light visual modes, and the preference persists across reloads.
