import { useEffect, useMemo, useState } from 'react';
import { formatCurrency } from '../utils/helpers.js';

export default function BookingModal({ open, onClose, space, onSubmit, loading }) {
  const [userName, setUserName] = useState('');
  const [carNumber, setCarNumber] = useState('');
  const [duration, setDuration] = useState(1);
  const [startTime, setStartTime] = useState('');

  const totalPrice = useMemo(() => (space ? duration * space.pricePerHour : 0), [duration, space]);
  const hasSlots = (space?.availableSlots ?? 0) > 0;

  useEffect(() => {
    if (!open) return;
    setUserName('');
    setCarNumber('');
    setDuration(1);
    setStartTime('');
  }, [open, space]);

  if (!open || !space) return null;

  function handleSubmit(event) {
    event.preventDefault();
    if (!hasSlots) return;
    onSubmit({ userName, carNumber, duration, startTime, totalPrice });
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/85 p-4 backdrop-blur-sm">
      <div className="w-full max-w-2xl rounded-[32px] border border-slate-800/80 bg-slate-900/95 p-6 shadow-glass">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-2xl font-semibold text-slate-100">Book {space.name}</h2>
            <p className="mt-2 text-sm text-slate-400">Reserve a parking slot and secure your trip with confidence.</p>
          </div>
          <button
            onClick={onClose}
            className="rounded-full border border-slate-800/70 bg-slate-950/80 px-4 py-2 text-sm text-slate-300 transition hover:bg-slate-900/90 hover:text-white"
          >
            Close
          </button>
        </div>

        <div className="mt-6 grid gap-4 rounded-[28px] bg-slate-950/80 p-4 text-slate-300 sm:grid-cols-2">
          <div>
            <p className="text-sm text-slate-400">Price / hour</p>
            <p className="mt-2 text-xl font-semibold text-slate-100">{formatCurrency(space.pricePerHour)}</p>
          </div>
          <div>
            <p className="text-sm text-slate-400">Available slots</p>
            <p className="mt-2 text-xl font-semibold text-slate-100">{space.availableSlots ?? 0}</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="space-y-2 text-sm text-slate-300">
              <span>Your Name</span>
              <input
                value={userName}
                onChange={(event) => setUserName(event.target.value)}
                required
                className="w-full rounded-3xl border border-slate-700 bg-slate-950/80 px-4 py-3 text-slate-100 focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-500/20"
              />
            </label>
            <label className="space-y-2 text-sm text-slate-300">
              <span>Car Number</span>
              <input
                value={carNumber}
                onChange={(event) => setCarNumber(event.target.value)}
                required
                className="w-full rounded-3xl border border-slate-700 bg-slate-950/80 px-4 py-3 text-slate-100 focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-500/20"
              />
            </label>
          </div>
          <div className="grid gap-4 sm:grid-cols-3">
            <label className="space-y-2 text-sm text-slate-300">
              <span>Duration</span>
              <input
                type="number"
                min="1"
                value={duration}
                onChange={(event) => setDuration(Number(event.target.value))}
                required
                className="w-full rounded-3xl border border-slate-700 bg-slate-950/80 px-4 py-3 text-slate-100 focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-500/20"
              />
            </label>
            <label className="space-y-2 text-sm text-slate-300 sm:col-span-2">
              <span>Start time</span>
              <input
                type="datetime-local"
                value={startTime}
                onChange={(event) => setStartTime(event.target.value)}
                required
                className="w-full rounded-3xl border border-slate-700 bg-slate-950/80 px-4 py-3 text-slate-100 focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-500/20"
              />
            </label>
          </div>
          <div className="rounded-3xl bg-slate-950/80 p-4 text-slate-300">
            <p className="text-sm text-slate-400">Total estimated price</p>
            <p className="mt-1 text-2xl font-semibold text-slate-100">{formatCurrency(totalPrice)}</p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="submit"
              disabled={loading || !hasSlots}
              className="rounded-3xl bg-sky-500 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-sky-400 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? 'Booking...' : hasSlots ? 'Confirm Booking' : 'Fully Booked'}
            </button>
            <button
              type="button"
              onClick={onClose}
              className="rounded-3xl border border-slate-700 px-6 py-3 text-sm text-slate-200 transition hover:bg-slate-800/80"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
