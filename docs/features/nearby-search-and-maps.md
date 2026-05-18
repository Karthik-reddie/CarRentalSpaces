# Nearby Search And Maps

## Purpose

Nearby search helps users discover parking spaces around their current or fallback location.

## What It Does

- Uses browser geolocation when available.
- Falls back to default Hyderabad coordinates when geolocation is unavailable or denied.
- Fetches nearby backend spaces by radius.
- Computes local fallback distances for saved spaces.
- Displays the current location in an embedded Google Maps view.
- Supports query search, price filtering, rating filtering, distance filtering, and sorting.

## Main Files

- `src/pages/NearbyPage.jsx`
- `src/components/FilterPanel.jsx`
- `src/components/SearchBar.jsx`
- `src/services/api.js`
- `src/utils/helpers.js`

## User Impact

Users can search, filter, sort, and inspect nearby rental parking spaces from one screen.
