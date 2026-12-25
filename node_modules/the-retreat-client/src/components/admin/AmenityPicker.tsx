import { useId, useState } from 'react';
import { ChevronDown, Plus, X, Check } from 'lucide-react';
import { amenityCatalogue, amenityIcon, amenityKey, findAmenity } from '../../lib/amenities';

// Select facilities from the predefined amenity catalogue.
export function AmenityPicker({ value, onChange }: { value: string[]; onChange: (value: string[]) => void }) {
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState('');
  const id = useId();
  const query = search.trim();
  const selected = (name: string) => value.some(v => amenityKey(v) === amenityKey(name));
  const toggle = (name: string) => onChange(selected(name) ? value.filter(v => amenityKey(v) !== amenityKey(name)) : [...value, name]);
  const options = amenityCatalogue.filter(a => [a.label, ...a.aliases].some(s => s.toLowerCase().includes(query.toLowerCase())));
  const addCustom = () => {
    if (!query || selected(query)) return;
    onChange([...value, findAmenity(query)?.label ?? query]);
    setSearch('');
  };
  return <div className="amenities-field full">
    <label id={`${id}-label`}>Amenities</label>
    <div className="amenity-list">
      {value.map(name => { const Icon = amenityIcon(name); return <div className="amenity-tag" key={amenityKey(name)}><Icon size={16}/><span>{name}</span><button type="button" aria-label={`Remove ${name}`} onClick={() => toggle(name)}><X size={15}/></button></div>; })}
    </div>
    <button type="button" className="amenity-picker-trigger" aria-expanded={open} aria-controls={id} onClick={() => setOpen(v => !v)}>{value.length ? `${value.length} amenities selected` : 'Select amenities'}<ChevronDown size={16}/></button>
    {open && <div className="amenity-picker-panel" id={id} role="group" aria-labelledby={`${id}-label`} onKeyDown={e => { if (e.key === 'Escape') setOpen(false); }}>
      <input aria-label="Search amenities" placeholder="Search amenities..." value={search} onChange={e => setSearch(e.target.value)} onKeyDown={e => { if (e.key === 'Enter') e.preventDefault(); }}/>
      <div className="amenity-picker-options">
        {options.map(a => <button type="button" key={a.id} className="amenity-picker-option" aria-pressed={selected(a.label)} onClick={() => toggle(a.label)}><a.icon size={18}/><span>{a.label}</span>{selected(a.label) && <Check size={16}/>}</button>)}
        {!options.length && <span className="amenity-picker-empty">No matching amenities</span>}
      </div>
      {query && !findAmenity(query) && !selected(query) && <button type="button" className="btn outline" onClick={addCustom}><Plus size={16}/> Add custom amenity: {query}</button>}
    </div>}
  </div>;
}
