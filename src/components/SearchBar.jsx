export default function SearchBar({ query, onChange, placeholder = 'Search nearby spaces...' }) {
  return (
    <div className="rounded-[28px] border border-slate-800/70 bg-slate-900/80 p-4 shadow-glass">
      <label className="relative block">
        <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500">🔍</span>
        <input
          value={query}
          onChange={(event) => onChange(event.target.value)}
          placeholder={placeholder}
          className="w-full rounded-3xl border border-slate-800/80 bg-slate-950/90 py-4 pl-12 pr-4 text-slate-100 placeholder:text-slate-500 transition focus:border-sky-500/60 focus:outline-none focus:ring-2 focus:ring-sky-500/20"
        />
      </label>
    </div>
  );
}
