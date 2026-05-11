export default function FilterPanel({ filters, onChange, onSortChange }) {
  return (
    <div className="grid gap-5 rounded-[32px] border border-slate-800/70 bg-slate-900/80 p-6 shadow-glass lg:grid-cols-[1fr_auto]">
      <div className="grid gap-4 sm:grid-cols-3">
        <label className="space-y-3 text-sm text-slate-300">
          <span className="block text-slate-400">Price ceiling</span>
          <input
            type="range"
            min="100"
            max="500"
            value={filters.price}
            onChange={(event) => onChange({ ...filters, price: Number(event.target.value) })}
            className="w-full accent-sky-500"
          />
          <p className="text-sm text-slate-400">Up to ₹{filters.price}</p>
        </label>

        <label className="space-y-3 text-sm text-slate-300">
          <span className="block text-slate-400">Minimum rating</span>
          <select
            value={filters.rating}
            onChange={(event) => onChange({ ...filters, rating: Number(event.target.value) })}
            className="w-full rounded-3xl border border-slate-700 bg-slate-950/80 px-4 py-3 text-slate-100 focus:border-sky-500 focus:outline-none"
          >
            <option value={0}>Any rating</option>
            <option value={4}>4.0+</option>
            <option value={4.5}>4.5+</option>
            <option value={4.8}>4.8+</option>
          </select>
        </label>

        <label className="space-y-3 text-sm text-slate-300">
          <span className="block text-slate-400">Maximum distance</span>
          <select
            value={filters.distance}
            onChange={(event) => onChange({ ...filters, distance: Number(event.target.value) })}
            className="w-full rounded-3xl border border-slate-700 bg-slate-950/80 px-4 py-3 text-slate-100 focus:border-sky-500 focus:outline-none"
          >
            <option value={10}>10 km</option>
            <option value={20}>20 km</option>
            <option value={35}>35 km</option>
            <option value={50}>50 km</option>
          </select>
        </label>
      </div>

      <div className="rounded-3xl border border-slate-800/70 bg-slate-950/60 p-5 text-sm text-slate-300 shadow-inner sm:self-center">
        <p className="text-slate-100">Sort by</p>
        <div className="mt-4 grid gap-3 sm:grid-cols-3">
          {['closest', 'cheapest', 'highestRated'].map((option) => (
            <button
              key={option}
              onClick={() => onSortChange(option)}
              className={`rounded-3xl px-4 py-3 text-sm transition ${filters.sort === option ? 'bg-sky-500 text-slate-950' : 'border border-slate-700 bg-slate-900/80 text-slate-300 hover:border-sky-500 hover:text-slate-100'}`}
            >
              {option === 'closest' ? 'Closest' : option === 'cheapest' ? 'Cheapest' : 'Highest Rated'}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
