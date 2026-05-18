import { getAvailabilityStatus, formatCurrency } from '../utils/helpers.js';

const defaultImage = 'https://images.unsplash.com/photo-1525609004556-c46c7d6cf023?auto=format&fit=crop&w=1400&q=80';

export default function RentalCard({ space, isFavorite, onToggleFavorite, onBook }) {
  const hasSlots = (space.availableSlots ?? 0) > 0;

  return (
    <div className="group overflow-hidden rounded-[32px] border border-slate-800/70 bg-slate-900/80 shadow-glass transition duration-300 hover:-translate-y-1 hover:border-sky-500/40 hover:shadow-sky-500/10">
      <div className="relative overflow-hidden">
        <img
          src={space.imageUrl || defaultImage}
          alt={space.name}
          className="h-56 w-full object-cover transition duration-500 group-hover:scale-105"
        />
        <button
          onClick={() => onToggleFavorite(space.id)}
          className="absolute right-4 top-4 inline-flex h-12 w-12 items-center justify-center rounded-full border border-slate-800/80 bg-slate-950/95 text-lg text-slate-100 shadow-lg shadow-slate-950/30 transition hover:border-sky-400"
          aria-label={isFavorite ? 'Remove favorite' : 'Add to favorites'}
        >
          {isFavorite ? '★' : '☆'}
        </button>
      </div>
      <div className="space-y-4 p-5">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <h3 className="text-xl font-semibold text-slate-100">{space.name}</h3>
            <p className="mt-2 text-sm text-slate-400">{space.address}</p>
            <p className="mt-3 text-sm text-slate-500">{space.description || 'Well-maintained parking space close to transit and city centers.'}</p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-slate-950/80 px-3 py-1 text-xs uppercase tracking-[0.2em] text-sky-300">{space.city || 'City'}</span>
            <span className="rounded-full bg-slate-950/80 px-3 py-1 text-xs font-semibold text-slate-100">{space.rating ?? '4.5'} ★</span>
          </div>
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          <div className="rounded-3xl bg-slate-950/80 p-4 text-sm text-slate-300">
            <p className="font-semibold text-slate-100">{formatCurrency(space.pricePerHour)}</p>
            <p className="text-slate-500">per hour</p>
          </div>
          <div className="rounded-3xl bg-slate-950/80 p-4 text-sm text-slate-300">
            <p className="font-semibold text-slate-100">{space.distance ? `${space.distance} km` : '—'}</p>
            <p className="text-slate-500">distance</p>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 text-sm text-slate-300">
          <span className="rounded-3xl border border-slate-800/70 bg-slate-950/70 px-3 py-2">{getAvailabilityStatus(space.availableSlots)}</span>
          <span className="rounded-3xl border border-slate-800/70 bg-slate-950/70 px-3 py-2">{space.availableSlots ?? 0} slots left</span>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            onClick={() => onBook(space)}
            disabled={!hasSlots}
            className="rounded-3xl bg-sky-500 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-sky-400 disabled:cursor-not-allowed disabled:bg-slate-700 disabled:text-slate-400"
          >
            {hasSlots ? 'Book Now' : 'Full'}
          </button>
          <span className="text-xs text-slate-500">Owner: {space.owner || 'Team'}</span>
        </div>
      </div>
    </div>
  );
}
