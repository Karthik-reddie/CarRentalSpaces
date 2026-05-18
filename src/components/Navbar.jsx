import { useContext, useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { ThemeContext } from '../context/ThemeContext.jsx';

const navItems = [
  { label: 'Home', path: '/' },
  { label: 'Nearby Spaces', path: '/nearby' },
  { label: 'Add Space', path: '/add-space' },
  { label: 'Bookings', path: '/bookings' }
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { darkMode, setDarkMode } = useContext(ThemeContext);
  const navigate = useNavigate();
  const toggleTheme = () => setDarkMode(!darkMode);
  const findSpaces = () => {
    setMenuOpen(false);
    navigate('/nearby');
  };

  return (
    <header className="sticky top-0 z-50 border-b border-slate-800/70 bg-slate-950/95 backdrop-blur-xl shadow-black/10">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-4 sm:px-6 lg:px-8 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center justify-between gap-3">
          <button
            onClick={() => navigate('/')}
            className="flex items-center gap-3 text-left text-slate-100 transition hover:text-sky-300"
          >
            <span className="inline-flex h-12 w-12 items-center justify-center rounded-3xl bg-sky-500/10 text-sky-300 ring-1 ring-sky-400/20">CR</span>
            <div>
              <p className="text-xs uppercase tracking-[0.35em] text-sky-400">Car Rental</p>
              <p className="text-lg font-semibold">Spaces</p>
            </div>
          </button>
          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-slate-800/80 bg-slate-900/80 text-slate-300 transition hover:border-sky-500 md:hidden"
            aria-expanded={menuOpen}
            aria-label="Toggle navigation"
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span className="text-xl">{menuOpen ? '✕' : '☰'}</span>
          </button>
        </div>

        <nav className={`flex-col gap-3 md:flex md:flex-row ${menuOpen ? 'flex' : 'hidden'}`}>
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              onClick={() => setMenuOpen(false)}
              className={({ isActive }) =>
                `rounded-full px-4 py-2 text-sm transition ${isActive ? 'bg-slate-800 text-sky-300' : 'text-slate-300 hover:bg-slate-900/80 hover:text-slate-100'}`
              }
            >
              {item.label}
            </NavLink>
          ))}
          <div className="flex flex-col gap-3 border-t border-slate-800/70 pt-3 md:hidden">
            <button
              type="button"
              onClick={toggleTheme}
              className="rounded-full border border-slate-800/80 bg-slate-900/80 px-4 py-2 text-left text-sm text-slate-100 transition hover:border-sky-500 hover:text-sky-200"
            >
              {darkMode ? 'Light' : 'Dark'} Mode
            </button>
            <button
              type="button"
              className="rounded-full bg-sky-500 px-4 py-2 text-left text-sm font-semibold text-slate-950 shadow-lg shadow-sky-500/20 transition hover:bg-sky-400"
              onClick={findSpaces}
            >
              Find Spaces
            </button>
          </div>
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <button
            onClick={toggleTheme}
            className="inline-flex items-center rounded-full border border-slate-800/80 bg-slate-900/80 px-4 py-2 text-sm text-slate-100 transition hover:border-sky-500 hover:text-sky-200"
          >
            {darkMode ? 'Light' : 'Dark'} Mode
          </button>
          <button
            className="inline-flex items-center rounded-full bg-sky-500 px-4 py-2 text-sm font-semibold text-slate-950 shadow-lg shadow-sky-500/20 transition hover:bg-sky-400"
            onClick={findSpaces}
          >
            Find Spaces
          </button>
        </div>
      </div>
    </header>
  );
}
