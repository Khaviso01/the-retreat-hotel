import { useState } from 'react';
import { PhotoPicker } from './PhotoPicker';
import { AmenityPicker } from './AmenityPicker';
import { uniqueAmenities } from '../../lib/amenities';
import { type Branch } from '../../lib/api';

// Edit branch details, amenities, policies, and cancellation settings before saving.
export function BranchForm({
  branch,
  onSave,
  onCancel,
}: {
  branch: Branch | null;
  onSave: (v: Branch) => Promise<void>;
  onCancel: () => void;
}) {

  
const [v, setV] = useState<Branch>({
  id: branch?.id ?? '',
  name: branch?.name ?? '',
  city: branch?.city ?? '',
  address: branch?.address ?? '',
  description: branch?.description ?? '',
  image: branch?.image ?? '',
  gallery: branch?.gallery ?? [],
  rating: branch?.rating ?? 0,
  amenities: uniqueAmenities(branch?.amenities ?? []),
  policies: branch?.policies ?? [],
  cancellationHours: branch?.cancellationHours ?? 48,
});

  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [reading, setReading] = useState(false);
  const set = (k: keyof Branch, value: unknown) =>
    setV((prev) => ({ ...prev, [k]: value }));

  const placeholders = { name: 'e.g. The Retreat — Cape Town', city: 'e.g. Cape Town', address: 'e.g. Sea Point, Cape Town', description: 'Describe the hotel and guest experience', image: 'Enter image URL' };

  return (
    <form
      className="form-grid"
      onSubmit={async (e) => {
        e.preventDefault();
        if (reading || busy) return;
        if (!v.image) { setError('Choose a cover image.'); return; }
        setBusy(true); setError('');
        try { await onSave(v); } catch (e) { setError((e as Error).message); } finally { setBusy(false); }
      }}
    >
      {(['name', 'city', 'address', 'description'] as const).map(
        (k) => (
          <label key={k} className={k === 'description' ? 'full' : ''}>
            {k.charAt(0).toUpperCase() + k.slice(1)}
            <input
              required
              placeholder={placeholders[k]}
              value={v[k]}
              onChange={(e) => set(k, e.target.value)}
            />
          </label>
        )
      )}
      <label>
        Rating
        <input
          type="number"
          min="0"
          max="5"
          step="0.1"
          placeholder="e.g. 4.5"
          value={v.rating}
          onChange={(e) => set('rating', Number(e.target.value))}
        />
      </label>

<label>
  Cancellation Period (Hours)
  <input
    type="number"
    min="0"
    step="1"
    placeholder="e.g. 48"
    required
    value={v.cancellationHours}
    onChange={(e) =>
      set('cancellationHours', Number(e.target.value))
    }
  />
</label>



      <PhotoPicker cover={v.image} gallery={v.gallery ?? []} onCover={value => set('image', value)} onGallery={value => set('gallery', value)} onBusy={setReading} />
      {error && <p className="error full">{error}</p>}
      <AmenityPicker value={v.amenities} onChange={items => set('amenities', items)} />

      <div className="actions full">
        <button type="button" className="btn outline" onClick={onCancel}>
          Cancel
        </button>
        <button type="submit" className="btn" disabled={busy || reading}>
  {busy ? 'Saving...' : branch ? 'Save Branch' : 'Add Branch'}
</button>
      </div>
    </form>
  );
}
