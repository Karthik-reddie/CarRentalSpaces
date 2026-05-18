# API Proxy

## Purpose

The Vite development server proxies frontend API calls to the Flask backend.

## What It Does

- Uses `/api` as the default frontend API base path.
- Proxies `/api/*` requests from Vite to `http://127.0.0.1:5000`.
- Keeps development requests same-origin from the browser perspective.
- Avoids hard-coding the Flask URL in normal frontend development.

## Main Files

- `src/services/api.js`
- `vite.config.js`
- `app.py`

## User Impact

The frontend can call backend endpoints consistently in development, while still allowing `VITE_API_BASE_URL` overrides for other environments.
