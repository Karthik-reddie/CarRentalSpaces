# LocalStorage Persistence

## Purpose

The app preserves user state in the browser so data remains available across reloads.

## What It Does

- Stores saved spaces.
- Stores saved bookings.
- Stores favorite space IDs.
- Stores recent views.
- Stores theme preference.
- Provides helper functions for reading and writing each data type.

## Main Files

- `src/utils/storage.js`
- `src/services/api.js`
- `src/context/ThemeContext.jsx`

## User Impact

Users do not lose local spaces, bookings, favorites, recent views, or theme preference after refreshing the page.
