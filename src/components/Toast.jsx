export default function Toast({ type = 'success', message = '', onClose }) {
  const bgClass = type === 'error' ? 'bg-rose-500/95' : 'bg-sky-500/95';

  return (
    <div className={`${bgClass} fixed bottom-6 right-6 z-50 flex max-w-sm items-center justify-between gap-4 rounded-3xl px-5 py-4 text-sm font-semibold text-slate-950 shadow-xl shadow-slate-950/20 transition duration-300`}>
      <span>{message}</span>
      {onClose && (
        <button type="button" onClick={onClose} className="rounded-full bg-slate-950/10 px-2 py-1 text-xs text-slate-950 transition hover:bg-slate-950/20">
          ✕
        </button>
      )}
    </div>
  );
}
