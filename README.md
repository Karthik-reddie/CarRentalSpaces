# Car Rental Spaces

A full-stack web application built with **React + Vite** frontend and **Python + Flask** backend. The app helps users discover nearby car rental parking spaces, book rentals, add new spaces, and track bookings using browser LocalStorage.

## Features

- Modern landing page with responsive glassmorphism UI
- Nearby rental spaces with browser geolocation
- Search, filters, and sort by distance, price, and rating
- Add new rental spaces with form validation
- Booking system with booking ID, price calculation, and slot updates
- Persistent data in browser LocalStorage
- Dark mode toggle, favorites, recent views, skeleton loading cards, and Google Maps embed

Detailed feature notes are available in [docs/features](docs/features/README.md).

## Setup

### Frontend

1. Open a terminal in the project folder
2. Install frontend dependencies
<br>
install npm in ur local machine first

```bash
npm install
```

3. Start the frontend server

```bash
npm run dev
```

### Backend

1. Install backend dependencies

```bash
pip install -r requirements.txt
```

2. Start the Flask server

```bash
python app.py
```

### Notes

- Frontend is configured to proxy API requests to `http://127.0.0.1:5000`
- App uses browser LocalStorage to persist rental spaces, bookings, favorites, and preferences
- If the backend restarts, in-memory data resets, but browser LocalStorage remains intact for the current browser
Learning GitHub workflow
practice change
