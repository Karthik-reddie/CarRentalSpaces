import axios from 'axios';

const apiBaseUrl = import.meta.env.VITE_API_BASE_URL || '/api';
const SPACE_KEY = 'car-rental-spaces';
const BOOKING_KEY = 'car-rental-bookings';

const starterSpaces = [
  {
    id: 'space-101',
    name: 'Skyline Parking Hub',
    owner: 'Amit Rao',
    address: 'Hitech City Road, Hyderabad, Telangana',
    latitude: 17.4474,
    longitude: 78.3918,
    pricePerHour: 220,
    totalSlots: 24,
    availableSlots: 8,
    imageUrl: 'https://images.unsplash.com/photo-1504215680853-026ed2a45def?auto=format&fit=crop&w=1200&q=80',
    description: 'Secure covered parking with EV charging access close to the IT corridor.',
    rating: 4.7,
    city: 'Hyderabad'
  },
  {
    id: 'space-102',
    name: 'Breeze Avenue Parking',
    owner: 'Neha Sharma',
    address: 'MG Road Junction, Bangalore, Karnataka',
    latitude: 12.9763,
    longitude: 77.6033,
    pricePerHour: 250,
    totalSlots: 18,
    availableSlots: 6,
    imageUrl: 'https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=1200&q=80',
    description: 'Open-air rental space near city center and metro station.',
    rating: 4.6,
    city: 'Bangalore'
  }
];

const api = axios.create({
  baseURL: apiBaseUrl,
  headers: {
    'Content-Type': 'application/json'
  }
});

function safeRead(key, fallback) {
  try {
    return JSON.parse(localStorage.getItem(key) || 'null') || fallback;
  } catch {
    return fallback;
  }
}

function safeWrite(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

function getLocalSpaces() {
  const spaces = safeRead(SPACE_KEY, []);
  if (spaces.length) return spaces;
  safeWrite(SPACE_KEY, starterSpaces);
  return starterSpaces;
}

function getDistanceKm(lat1, lon1, lat2, lon2) {
  const toRad = (value) => (Number(value) * Math.PI) / 180;
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a = Math.sin(dLat / 2) ** 2 + Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) ** 2;
  return 6371 * (2 * Math.asin(Math.sqrt(a)));
}

export async function fetchSpaces() {
  try {
    const response = await api.get('/spaces');
    return response.data.spaces || [];
  } catch {
    return getLocalSpaces();
  }
}

export async function fetchNearbySpaces(latitude, longitude, radius = 50) {
  try {
    const response = await api.get('/spaces/nearby', {
      params: { latitude, longitude, radius }
    });
    return response.data.nearby || [];
  } catch {
    return getLocalSpaces()
      .map((space) => ({
        ...space,
        distance: Number(getDistanceKm(latitude, longitude, space.latitude, space.longitude).toFixed(2))
      }))
      .filter((space) => space.distance <= radius)
      .sort((a, b) => a.distance - b.distance);
  }
}

export async function addSpace(spaceData) {
  try {
    const response = await api.post('/spaces', spaceData);
    return response.data.space;
  } catch {
    const newSpace = {
      ...spaceData,
      id: `space-${crypto.randomUUID().slice(0, 8)}`
    };
    safeWrite(SPACE_KEY, [newSpace, ...getLocalSpaces()]);
    return newSpace;
  }
}

export async function createBooking(bookingData) {
  try {
    const response = await api.post('/bookings', bookingData);
    return response.data.booking;
  } catch {
    const booking = {
      id: `BKG-${crypto.randomUUID().slice(0, 6).toUpperCase()}`,
      status: 'Confirmed',
      ...bookingData
    };
    safeWrite(BOOKING_KEY, [booking, ...safeRead(BOOKING_KEY, [])]);
    return booking;
  }
}

export async function fetchBookings() {
  try {
    const response = await api.get('/bookings');
    return response.data.bookings || [];
  } catch {
    return safeRead(BOOKING_KEY, []);
  }
}

export async function cancelBooking(id) {
  try {
    const response = await api.delete(`/bookings/${id}`);
    return response.data;
  } catch {
    safeWrite(BOOKING_KEY, safeRead(BOOKING_KEY, []).filter((booking) => booking.id !== id));
    return { message: 'Booking cancelled locally' };
  }
}
