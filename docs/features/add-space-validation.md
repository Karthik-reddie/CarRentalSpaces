# Add Space Validation

## Purpose

The add-space form validates user input before sending data to the API or local fallback.

## What It Does

- Requires all form fields.
- Validates price and slot values.
- Prevents available slots from exceeding total slots.
- Validates latitude and longitude ranges.
- Adds numeric input constraints for coordinates, price, and slots.

## Main Files

- `src/pages/AddSpacePage.jsx`
- `app.py`

## User Impact

Bad listings are caught before submission, reducing broken nearby search results and impossible availability states.
