import { useState } from 'react';
import {
  Trash2,
  Plus,
} from 'lucide-react';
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
  amenities: branch?.amenities ?? [],
  policies: branch?.policies ?? [],
  cancellationHours: branch?.cancellationHours ?? 48,
});

// Stores the amenity currently being typed.
const [newAmenity, setNewAmenity] = useState('');

// Add a new amenity to the branch.
const addAmenity = () => {
  const amenity = newAmenity.trim();

  if (!amenity) return;

  // Prevent duplicate amenities.
  if (v.amenities.some(a => a.toLowerCase() === amenity.toLowerCase())) {
    return;
  }

  setV(prev => ({
    ...prev,
    amenities: [...prev.amenities, amenity],
  }));

  setNewAmenity('');
};

// Remove an amenity from the branch.
const removeAmenity = (amenity: string) => {
  setV(prev => ({
    ...prev,
    amenities: prev.amenities.filter(a => a !== amenity),
  }));
};


  const set = (k: keyof Branch, value: unknown) =>
    setV((prev) => ({ ...prev, [k]: value }));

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
            {k.toUpperCase()}
            <input
              required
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
    required
    value={v.cancellationHours}
    onChange={(e) =>
      set('cancellationHours', Number(e.target.value))
    }
  />
</label>



{/* Branch amenities */}
<div className="amenities-field full">
  <label htmlFor="new-amenity">Amenities</label>

  <div className="amenity-input-row">
    <input
      id="new-amenity"
      type="text"
      placeholder="e.g. Free Wi-Fi, Swimming Pool"
      value={newAmenity}
      onChange={(e) => setNewAmenity(e.target.value)}
      onKeyDown={(e) => {
        if (e.key === 'Enter') {
          e.preventDefault();
          addAmenity();
        }
      }}
    />

    <button
      type="button"
      className="btn"
      onClick={addAmenity}
      disabled={!newAmenity.trim()}
    >
      <Plus size={17} />
      Add
    </button>
  </div>

  {v.amenities.length > 0 && (
    <div className="amenity-list">
      {v.amenities.map((amenity) => (
        <div className="amenity-tag" key={amenity}>
          <span>{amenity}</span>

          <button
            type="button"
            onClick={() => removeAmenity(amenity)}
            aria-label={`Remove ${amenity}`}
          >
            <Trash2 size={15} />
          </button>
        </div>
      ))}
    </div>
  )}
</div>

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
