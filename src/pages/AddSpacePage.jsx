import { useEffect, useState } from 'react';
import { addSpace } from '../services/api.js';
import { getSavedSpaces, setSavedSpaces } from '../utils/storage.js';
import Toast from '../components/Toast.jsx';
import { useNavigate } from 'react-router-dom';

const initialState = {
  name: '',
  owner: '',
  address: '',
  latitude: '',
  longitude: '',
  pricePerHour: '',
  totalSlots: '',
  availableSlots: '',
  imageUrl: '',
  description: ''
};

const inputFields = [
  { label: 'Space Name', field: 'name' },
  { label: 'Owner Name', field: 'owner' },
  { label: 'Address', field: 'address' },
  { label: 'Latitude', field: 'latitude', type: 'number', min: -90, max: 90, step: 'any' },
  { label: 'Longitude', field: 'longitude', type: 'number', min: -180, max: 180, step: 'any' },
  { label: 'Price per hour', field: 'pricePerHour', type: 'number', min: 1 },
  { label: 'Total parking slots', field: 'totalSlots', type: 'number', min: 1 },
  { label: 'Available slots', field: 'availableSlots', type: 'number', min: 0 },
  { label: 'Image URL', field: 'imageUrl' }
];

export default function AddSpacePage() {
  const [formData, setFormData] = useState(initialState);
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), 3200);
    return () => clearTimeout(timer);
  }, [toast]);

  const handleChange = (field) => (event) => {
    setFormData({ ...formData, [field]: event.target.value });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const missing = Object.entries(formData).filter(([_, value]) => !value.trim());
    if (missing.length > 0) {
      setToast({ type: 'error', message: 'Please fill in all required fields.' });
      return;
    }
    const totalSlots = Number(formData.totalSlots);
    const availableSlots = Number(formData.availableSlots);
    const latitude = Number(formData.latitude);
    const longitude = Number(formData.longitude);

    if (Number(formData.pricePerHour) <= 0 || totalSlots < 1 || availableSlots < 0) {
      setToast({ type: 'error', message: 'Price and slot values must be positive.' });
      return;
    }

    if (availableSlots > totalSlots) {
      setToast({ type: 'error', message: 'Available slots cannot exceed total slots.' });
      return;
    }

    if (latitude < -90 || latitude > 90 || longitude < -180 || longitude > 180) {
      setToast({ type: 'error', message: 'Please enter valid latitude and longitude values.' });
      return;
    }

    setLoading(true);
    try {
      const newSpace = await addSpace({
        ...formData,
        pricePerHour: Number(formData.pricePerHour),
        totalSlots,
        availableSlots,
        latitude,
        longitude,
        rating: 4.5,
        city: formData.address.split(',').slice(-2).join(', ').trim() || 'Unknown'
      });
      const saved = getSavedSpaces();
      setSavedSpaces([newSpace, ...saved.filter((space) => space.id !== newSpace.id)]);
      setToast({ type: 'success', message: 'Space added successfully!' });
      setFormData(initialState);
      setTimeout(() => navigate('/nearby'), 1200);
    } catch (error) {
      setToast({ type: 'error', message: 'Failed to add the rental space.' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto max-w-6xl space-y-10 px-4 py-8 sm:px-6 lg:px-8">
      <section className="rounded-[32px] border border-slate-800/70 bg-slate-900/80 p-10 shadow-glass">
        <h1 className="text-3xl font-semibold text-slate-100">Add Rental Space</h1>
        <p className="mt-3 max-w-2xl text-slate-400">
          Share a premium parking spot or rental space with nearby users. Fill in the details and publish instantly.
        </p>
      </section>

      <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
        <form onSubmit={handleSubmit} className="rounded-[32px] border border-slate-800/70 bg-slate-900/80 p-8 shadow-glass">
          <div className="grid gap-6 lg:grid-cols-2">
            {inputFields.map((input) => (
              <label key={input.field} className="space-y-2 text-sm text-slate-300">
                <span>{input.label}</span>
                <input
                  type={input.type || 'text'}
                  min={input.min}
                  max={input.max}
                  step={input.step}
                  value={formData[input.field]}
                  onChange={handleChange(input.field)}
                  required
                  className="w-full rounded-3xl border border-slate-700 bg-slate-950/80 px-4 py-3 text-slate-100 transition focus:border-sky-500/60 focus:outline-none focus:ring-2 focus:ring-sky-500/20"
                />
              </label>
            ))}
          </div>

          <label className="space-y-2 text-sm text-slate-300">
            <span>Description</span>
            <textarea
              value={formData.description}
              onChange={handleChange('description')}
              rows="5"
              required
              className="w-full rounded-3xl border border-slate-700 bg-slate-950/80 px-4 py-3 text-slate-100 transition focus:border-sky-500/60 focus:outline-none focus:ring-2 focus:ring-sky-500/20"
            />
          </label>

          <div className="flex flex-wrap items-center gap-4 pt-4">
            <button
              type="submit"
              disabled={loading}
              className="rounded-3xl bg-sky-500 px-6 py-4 text-sm font-semibold text-slate-950 transition hover:bg-sky-400 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? 'Saving...' : 'Save Space'}
            </button>
            <span className="text-sm text-slate-400">You will be redirected to Nearby Spaces after success.</span>
          </div>
        </form>

        <aside className="space-y-6 rounded-[32px] border border-slate-800/70 bg-slate-950/80 p-8 shadow-glass">
          <div className="rounded-[28px] bg-slate-900/80 p-6">
            <p className="text-sm uppercase tracking-[0.35em] text-sky-400">Quick tips</p>
            <ul className="mt-4 space-y-3 text-slate-400">
              <li>• Use a high quality image to make your space stand out.</li>
              <li>• Provide the exact address for accurate nearby results.</li>
              <li>• Set realistic pricing and available slots for faster booking.</li>
            </ul>
          </div>
          <div className="rounded-[28px] border border-sky-500/20 bg-slate-900/80 p-6">
            <p className="text-sm font-semibold text-slate-100">Instant listing.</p>
            <p className="mt-2 text-slate-400">Your rental space will appear in Nearby Spaces immediately after saving.</p>
          </div>
        </aside>
      </div>

      {toast && <Toast type={toast.type} message={toast.message} onClose={() => setToast(null)} />}
    </div>
  );
}
