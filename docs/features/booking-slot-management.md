# Booking Slot Management

## Purpose

Bookings now update parking availability so displayed slot counts match actual reservations.

## What It Does

- Rejects bookings for spaces that do not exist.
- Rejects bookings when a space has no available slots.
- Decrements `availableSlots` after a successful backend booking.
- Restores one slot when a booking is canceled.
- Caps restored slots at `totalSlots`.

## Main Files

- `app.py`
- `src/pages/NearbyPage.jsx`
- `src/pages/BookingsPage.jsx`

## User Impact

Users see more accurate availability, and the backend no longer allows unlimited bookings against a full space.
