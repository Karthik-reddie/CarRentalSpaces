import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getSavedSpaces, getSavedBookings, getFavorites, getRecentViews } from '../utils/storage.js';

const cards = [
  { title: 'Nearby Rental Spaces', description: 'Discover car rental parking near your location with distance, pricing, and availability.' },
  { title: 'Add New Space', description: 'Submit your rental parking listing with location, pricing, and images.' },
  { title: 'Manage Bookings', description: 'View active reservations and cancel bookings from your dashboard.' }
];

export default function HomePage() {
  const [spaceCount, setSpaceCount] = useState(0);
  const [bookingCount, setBookingCount] = useState(0);
  const [favoriteCount, setFavoriteCount] = useState(0);
  const [recent, setRecent] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    setSpaceCount(getSavedSpaces().length);
    setBookingCount(getSavedBookings().length);
    setFavoriteCount(getFavorites().length);
    setRecent(getRecentViews());
  }, []);

  return (
    <div className="mx-auto max-w-7xl space-y-10 px-4 py-8 sm:px-6 lg:px-8">
      <section className="relative overflow-hidden rounded-[32px] border border-slate-800/70 bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950/95 p-10 shadow-glass">
        <div className="pointer-events-none absolute -right-16 top-10 h-44 w-44 rounded-full bg-sky-500/10 blur-3xl" />
        <div className="pointer-events-none absolute left-0 top-0 h-72 w-72 rounded-full bg-slate-700/20 blur-3xl" />
        <div className="relative grid gap-10 lg:grid-cols-[1.4fr_0.9fr] lg:items-center">
          <div className="space-y-6">
            <p className="text-sm uppercase tracking-[0.35em] text-sky-400">Car Rental Spaces</p>
            <h1 className="max-w-3xl text-4xl font-semibold leading-tight text-slate-100 sm:text-5xl">
              Discover the best car rental parking spots nearby.
            </h1>
            <p className="max-w-2xl text-slate-400">
              Browse curated rental locations with live availability, pricing, and booking support. Start your search, add a new space, or manage reservations in one place.
            </p>
            <div className="flex flex-wrap gap-4">
              <button
                onClick={() => navigate('/nearby')}
                className="rounded-3xl bg-sky-500 px-6 py-4 text-sm font-semibold text-slate-950 transition hover:bg-sky-400"
              >
                Explore Nearby Spaces
              </button>
              <button
                onClick={() => navigate('/add-space')}
                className="rounded-3xl border border-slate-700 px-6 py-4 text-sm text-slate-200 transition hover:border-sky-500"
              >
                Add Rental Space
              </button>
            </div>
          </div>

          <div className="space-y-5 rounded-[32px] border border-slate-800/70 bg-slate-950/80 p-6 shadow-glass">
            <p className="text-sm uppercase tracking-[0.35em] text-slate-500">Dashboard snapshot</p>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-3xl bg-slate-900/80 p-5">
                <p className="text-3xl font-semibold text-slate-100">{spaceCount}</p>
                <p className="text-sm text-slate-400">Spaces saved</p>
              </div>
              <div className="rounded-3xl bg-slate-900/80 p-5">
                <p className="text-3xl font-semibold text-slate-100">{bookingCount}</p>
                <p className="text-sm text-slate-400">Bookings managed</p>
              </div>
              <div className="rounded-3xl bg-slate-900/80 p-5">
                <p className="text-3xl font-semibold text-slate-100">{favoriteCount}</p>
                <p className="text-sm text-slate-400">Favorites saved</p>
              </div>
              <div className="rounded-3xl bg-slate-900/80 p-5">
                <p className="text-3xl font-semibold text-slate-100">Fast booking</p>
                <p className="text-sm text-slate-400">Reserve a slot in seconds with one-click booking.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="grid gap-6 lg:grid-cols-3">
        {cards.map((card) => (
          <div key={card.title} className="rounded-[32px] border border-slate-800/70 bg-slate-900/80 p-6 shadow-glass transition duration-300 hover:-translate-y-1 hover:border-sky-500/40">
            <h2 className="text-xl font-semibold text-slate-100">{card.title}</h2>
            <p className="mt-4 text-slate-400">{card.description}</p>
          </div>
        ))}
      </section>

      <section className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="rounded-[32px] border border-slate-800/70 bg-slate-900/80 p-8 shadow-glass">
          <h2 className="text-2xl font-semibold text-slate-100">Stay in control of your rentals</h2>
          <p className="mt-3 text-slate-400">
            Manage your entire parking inventory, review bookings, and keep track of favorites from one elegant dashboard.
          </p>
        </div>

        <div className="space-y-4 rounded-[32px] border border-slate-800/70 bg-slate-950/80 p-6 shadow-glass">
          <p className="text-sm uppercase tracking-[0.35em] text-slate-500">Recently viewed</p>
          {recent.length ? (
            <div className="space-y-4">
              {recent.map((item) => (
                <div key={item.id} className="rounded-3xl border border-slate-800/70 bg-slate-900/80 p-4">
                  <p className="font-semibold text-slate-100">{item.name}</p>
                  <p className="mt-1 text-sm text-slate-500">{item.address}</p>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-sm text-slate-500">No recent views yet. Explore nearby spaces to start.</p>
          )}
        </div>
      </section>
    </div>
  );
}
