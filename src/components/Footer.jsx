export default function Footer() {
  return (
    <footer className="border-t border-slate-800/70 bg-slate-950/95 py-10 text-slate-400">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:grid-cols-3 sm:px-6 lg:px-8">
        <div className="space-y-4">
          <div className="inline-flex items-center gap-3">
            <div className="inline-flex h-12 w-12 items-center justify-center rounded-3xl bg-sky-500/10 text-sky-300 ring-1 ring-sky-400/20">CR</div>
            <div>
              <p className="text-sm uppercase tracking-[0.35em] text-sky-400">Car Rental Spaces</p>
              <p className="text-lg font-semibold text-slate-100">Your parking marketplace.</p>
            </div>
          </div>
          <p className="max-w-sm text-sm text-slate-400">Discover rental spaces, manage bookings, and keep your parking experience smooth with modern location-aware search.</p>
        </div>

        <div className="space-y-4 text-sm">
          <p className="font-semibold text-slate-100">Explore</p>
          <p>Nearby Spaces</p>
          <p>Add Space</p>
          <p>Bookings</p>
        </div>

        <div className="space-y-4 text-sm">
          <p className="font-semibold text-slate-100">Support</p>
          <p>Help Center</p>
          <p>Contact</p>
          <p>Terms</p>
        </div>
      </div>
      <div className="mx-auto mt-10 max-w-7xl border-t border-slate-800/70 px-4 pt-6 text-center text-xs text-slate-500 sm:px-6 lg:px-8">
        © 2026 Car Rental Spaces. Built with speed, reliability, and user-first parking discovery.
      </div>
    </footer>
  );
}
