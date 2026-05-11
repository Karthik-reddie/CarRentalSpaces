export default function Loader({ message = 'Loading content...' }) {
  return (
    <div className="flex min-h-[240px] items-center justify-center rounded-[32px] border border-slate-800/70 bg-slate-900/80 p-10 shadow-glass">
      <div className="flex items-center gap-4 text-slate-100">
        <span className="h-10 w-10 animate-spin rounded-full border-4 border-slate-700 border-t-sky-400" />
        <span className="text-base font-medium">{message}</span>
      </div>
    </div>
  );
}
