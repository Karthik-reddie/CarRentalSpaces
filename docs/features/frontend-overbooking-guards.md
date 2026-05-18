# Frontend Overbooking Guards

## Purpose

The frontend prevents users from starting or confirming bookings for full spaces.

## What It Does

- Disables the rental card booking button when `availableSlots` is zero.
- Shows `Full` instead of `Book Now` for unavailable spaces.
- Blocks booking modal submission if the selected space has no slots left.
- Shows a toast message when a user attempts to book a full space.

## Main Files

- `src/components/RentalCard.jsx`
- `src/components/BookingModal.jsx`
- `src/pages/NearbyPage.jsx`

## User Impact

Users get immediate feedback and cannot accidentally submit impossible bookings.
