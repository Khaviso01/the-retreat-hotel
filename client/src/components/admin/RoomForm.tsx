import { useState, type FormEvent } from 'react';
import { PhotoPicker } from './PhotoPicker';
import { type Room, type Branch } from '../../lib/api';

// Collect room details for creation or editing and submit them through the supplied save handler.
export function RoomForm({
  branches,
  initial,
  onSave,
  onCancel,
}: {
  branches: Branch[];
  initial?: Room | null;
  onSave: (v: Omit<Room, 'id'>) => Promise<void>;
  onCancel: () => void;
}) {
  const [v, setV] = useState<Omit<Room, 'id'>>({
    branchId: initial?.branchId || branches[0]?.id || '',
    name: initial?.name || '',
    type: initial?.type || 'Deluxe',
    capacity: initial?.capacity || 2,
    price: initial?.price || 1850,
    available: initial?.available ?? true,
    image: initial?.image || '',
    gallery: initial?.gallery ?? [],
    description: initial?.description || '',
  });
  const [reading, setReading] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  const set = (key: keyof typeof v, value: unknown) =>
    setV((prev) => ({ ...prev, [key]: value }));

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (reading || busy) return;
    if (!v.image) { setError('Choose a cover image.'); return; }
    setBusy(true);
    setError('');
    try {
      await onSave(v);
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <form className="form-grid" onSubmit={submit}>
      <label>
        Room Name
        <input
          required
          placeholder="e.g. Executive Room"
          value={v.name}
          onChange={(e) => set('name', e.target.value)}
        />
      </label>
      <label>
        Branch
        <select
          value={v.branchId}
          onChange={(e) => set('branchId', e.target.value)}
        >
          {branches.map((b) => (
            <option value={b.id} key={b.id}>
              {b.name}
            </option>
          ))}
        </select>
      </label>
      <label>
        Room Type
        <select
          value={v.type}
          onChange={(e) => set('type', e.target.value)}
        >
          {['Deluxe', 'Executive', 'Family', 'Suite', 'Standard'].map((t) => (
            <option key={t}>{t}</option>
          ))}
        </select>
      </label>
      <label>
        Capacity
        <input
          type="number"
          min="1"
          required
          placeholder="e.g. 2"
          value={v.capacity}
          onChange={(e) => set('capacity', Number(e.target.value))}
        />
      </label>
      <label>
        Price per Night (R)
        <input
          type="number"
          min="1"
          required
          placeholder="e.g. 1850"
          value={v.price}
          onChange={(e) => set('price', Number(e.target.value))}
        />
      </label>
      <label>
        Availability
        <select
          value={String(v.available)}
          onChange={(e) => set('available', e.target.value === 'true')}
        >
          <option value="true">Available</option>
          <option value="false">Unavailable</option>
        </select>
      </label>
      <PhotoPicker cover={v.image} gallery={v.gallery ?? []} onCover={value => set('image', value)} onGallery={value => set('gallery', value)} onBusy={setReading} />
      <label className="full">
        Description
        <textarea
          rows={4}
          placeholder="Describe the room and its features"
          value={v.description}
          onChange={(e) => set('description', e.target.value)}
        />
      </label>
      {error && <p className="error full">{error}</p>}
      <div className="actions full">
        <button type="button" className="btn outline" onClick={onCancel}>
          Cancel
        </button>
        <button className="btn" disabled={busy || reading}>
          {busy ? 'Saving...' : initial ? 'Save Changes' : 'Add Room'}
        </button>
      </div>
    </form>
  );
}
