import { useEffect, useMemo, useState } from 'react';
import { cancelBooking, fetchBookings } from '../services/api.js';
import { getSavedBookings, setSavedBookings, getSavedSpaces, setSavedSpaces } from '../utils/storage.js';
import Toast from '../components/Toast.jsx';

export default function BookingsPage() {
  const [bookings, setBookings] = useState([]);
  const [toast, setToast] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const saved = getSavedBookings();
    if (saved.length) {
      setBookings(saved);
      setLoading(false);
    } else {
      fetchBookings()
        .then((remote) => {
          setBookings(remote);
          setSavedBookings(remote);
        })
        .catch(() => setToast({ type: 'error', message: 'Unable to load bookings' }))
        .finally(() => setLoading(false));
    }
  }, []);

  const totalBookings = useMemo(() => bookings.length, [bookings]);
  const totalRevenue = useMemo(() => bookings.reduce((sum, item) => sum + Number(item.totalPrice || 0), 0), [bookings]);

  async function handleCancel(id) {
    try {
      await cancelBooking(id);
      const remaining = bookings.filter((item) => item.id !== id);
      setBookings(remaining);
      setSavedBookings(remaining);
      const spaces = getSavedSpaces().map((space) => {
        const booking = bookings.find((item) => item.id === id);
        if (booking && space.id === booking.spaceId) {
          return { ...space, availableSlots: space.availableSlots + 1 };
        }
        return space;
      });
      setSavedSpaces(spaces);
      setToast({ type: 'success', message: 'Booking cancelled successfully' });
    } catch (error) {
      setToast({ type: 'error', message: 'Unable to cancel booking' });
    }
  }

  return (
    <div className="mx-auto max-w-7xl space-y-8 px-4 py-8 sm:px-6 lg:px-8">
      <section className="rounded-[32px] border border-slate-800/70 bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950/95 p-8 shadow-glass">
        <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
          <div>
            <h1 className="text-3xl font-semibold text-slate-100">My Bookings</h1>
            <p className="mt-3 text-slate-400">Manage your active bookings, view totals, and cancel reservations when needed.</p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-3xl bg-slate-950/80 p-5 text-slate-300">
              <p className="text-2xl font-semibold text-slate-100">{totalBookings}</p>
              <p className="text-sm">Total bookings</p>
            </div>
            <div className="rounded-3xl bg-slate-950/80 p-5 text-slate-300">
              <p className="text-2xl font-semibold text-slate-100">₹{totalRevenue.toFixed(0)}</p>
              <p className="text-sm">Total booked revenue</p>
            </div>
          </div>
        </div>
      </section>

      {loading ? (
        <div className="rounded-[32px] border border-slate-800/70 bg-slate-900/80 p-10 text-center text-slate-400 shadow-glass">Loading bookings...</div>
      ) : bookings.length ? (
        <div className="space-y-5">
          {bookings.map((booking) => (
            <div key={booking.id} className="rounded-[32px] border border-slate-800/70 bg-slate-900/80 p-6 shadow-glass">
              <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                <div>
                  <h2 className="text-xl font-semibold text-slate-100">{booking.spaceName}</h2>
                  <p className="mt-1 text-sm text-slate-400">Booking ID: {booking.id}</p>
                </div>
                <span className="rounded-3xl bg-slate-950/80 px-4 py-2 text-sm text-slate-300">{booking.status}</span>
              </div>
              <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                <div className="rounded-3xl border border-slate-800/70 bg-slate-950/80 p-4">
                  <p className="text-sm text-slate-400">User Name</p>
                  <p className="mt-2 text-slate-100">{booking.userName}</p>
                </div>
                <div className="rounded-3xl border border-slate-800/70 bg-slate-950/80 p-4">
                  <p className="text-sm text-slate-400">Car Number</p>
                  <p className="mt-2 text-slate-100">{booking.carNumber}</p>
                </div>
                <div className="rounded-3xl border border-slate-800/70 bg-slate-950/80 p-4">
                  <p className="text-sm text-slate-400">Duration</p>
                  <p className="mt-2 text-slate-100">{booking.duration} hrs</p>
                </div>
                <div className="rounded-3xl border border-slate-800/70 bg-slate-950/80 p-4">
                  <p className="text-sm text-slate-400">Total Price</p>
                  <p className="mt-2 text-slate-100">₹{Number(booking.totalPrice).toFixed(0)}</p>
                </div>
              </div>
              <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-sm text-slate-400">Start time: {booking.startTime}</p>
                <button
                  onClick={() => handleCancel(booking.id)}
                  className="w-full rounded-3xl bg-rose-500 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-rose-400 sm:w-auto"
                >
                  Cancel Booking
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="rounded-[32px] border border-slate-800/70 bg-slate-900/80 p-10 text-center text-slate-400 shadow-glass">
          <p className="text-lg text-slate-100">No bookings yet.</p>
          <p className="mt-2">Visit Nearby Spaces to make your first reservation.</p>
        </div>
      )}
      {toast && <Toast type={toast.type} message={toast.message} onClose={() => setToast(null)} />}
    </div>
  );
}
