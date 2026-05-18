# API Local Fallback

## Purpose

The API service keeps the frontend usable even when the Flask backend is not running.

## What It Does

- Falls back to browser LocalStorage when API requests fail.
- Seeds starter rental spaces if no spaces exist locally.
- Supports local versions of fetching spaces, nearby search, adding spaces, creating bookings, and canceling bookings.
- Prevents the app from becoming unusable during backend downtime or local development setup issues.

## Main Files

- `src/services/api.js`
- `src/utils/storage.js`

## User Impact

Users can still browse spaces, add spaces, and manage bookings without needing the backend process to be active.
