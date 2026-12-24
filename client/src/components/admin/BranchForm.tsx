import { useState } from 'react';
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
  rating: branch?.rating ?? 0,
  amenities: uniqueAmenities(branch?.amenities ?? []),
  policies: branch?.policies ?? [],
  cancellationHours: branch?.cancellationHours ?? 48,
});

  const set = (k: keyof Branch, value: unknown) =>
    setV((prev) => ({ ...prev, [k]: value }));

  const placeholders = { name: 'e.g. The Retreat — Cape Town', city: 'e.g. Cape Town', address: 'e.g. Sea Point, Cape Town', description: 'Describe the hotel and guest experience', image: 'Enter image URL' };

  return (
    <form
      className="form-grid"
      onSubmit={async (e) => {
        e.preventDefault();
        await onSave(v);
      }}
    >
      {(['name', 'city', 'address', 'description', 'image'] as const).map(
        (k) => (
          <label key={k} className={k === 'description' ? 'full' : ''}>
            {k === 'image' ? 'Image URL' : k.charAt(0).toUpperCase() + k.slice(1)}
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



      <AmenityPicker value={v.amenities} onChange={items => set('amenities', items)} />

      <div className="actions full">
        <button type="button" className="btn outline" onClick={onCancel}>
          Cancel
        </button>
        <button type="submit" className="btn">
  {branch ? 'Save Branch' : 'Add Branch'}
</button>
      </div>
    </form>
  );
}
