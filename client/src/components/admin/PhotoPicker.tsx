import { useState, type ChangeEvent } from 'react';
import { Upload, X } from 'lucide-react';

// Resize local photos before saving to keep database and API payloads bounded.
async function prepare(file: File): Promise<string> {
  if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type) || file.size > 15 * 1024 * 1024) throw new Error('Choose a JPG, PNG or WebP image under 15 MB.');
  const url = URL.createObjectURL(file);
  try {
    const img = new Image();
    img.src = url;
    await img.decode();
    const scale = Math.min(1, 1400 / Math.max(img.width, img.height));
    const canvas = document.createElement('canvas');
    canvas.width = Math.max(1, Math.round(img.width * scale));
    canvas.height = Math.max(1, Math.round(img.height * scale));
    const ctx = canvas.getContext('2d');
    if (!ctx) throw new Error('Image processing is unavailable.');
    ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
    for (const quality of [.82, .65, .45, .25]) {
      const data = canvas.toDataURL('image/jpeg', quality);
      if (data.length <= 700000) return data;
    }
    throw new Error('Image is too large after compression. Choose a smaller photo.');
  } finally { URL.revokeObjectURL(url); }
}

// Manage cover and gallery image selections for accommodation forms.
export function PhotoPicker({cover, gallery, onCover, onGallery, onBusy}: {
  cover: string; gallery: string[]; onCover: (value: string) => void;
  onGallery: (value: string[]) => void; onBusy: (value: boolean) => void;
}) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  async function pick(e: ChangeEvent<HTMLInputElement>, multiple: boolean) {
    const files = Array.from(e.target.files ?? []); e.target.value = '';
    if (!files.length || busy) return;
    if (multiple && files.length + gallery.length > 6) { setError('Choose up to six gallery photos.'); return; }
    setBusy(true); onBusy(true); setError('');
    try {
      const photos = await Promise.all(files.map(prepare));
      if (multiple) onGallery([...new Set([...gallery, ...photos])]); else onCover(photos[0]);
    } catch (e) { setError((e as Error).message); }
    finally { setBusy(false); onBusy(false); }
  }
  return <div className="full photo-picker">
    <label className="photo-label">Cover image</label>
    {cover && <div className="photo-preview cover"><img src={cover} alt="Cover preview" /><button type="button" disabled={busy} aria-label="Remove cover" onClick={() => onCover('')}><X size={16}/></button></div>}
    <label className="photo-upload"><Upload size={17}/><span>{cover ? 'Replace cover image' : 'Choose cover image'}</span><input aria-label="Choose cover image" type="file" accept="image/jpeg,image/png,image/webp" disabled={busy} onChange={e => void pick(e, false)}/></label>
    <label className="photo-label">Gallery images ({gallery.length}/6)</label>
    <div className="photo-grid">{gallery.map((src, i) => <div className="photo-preview" key={i}><img src={src} alt={`Gallery photo ${i+1}`}/><button type="button" disabled={busy} aria-label={`Remove gallery photo ${i+1}`} onClick={() => onGallery(gallery.filter((_, j) => i !== j))}><X size={16}/></button></div>)}</div>
    <label className="photo-upload"><Upload size={17}/><span>Add gallery photos</span><input aria-label="Add gallery photos" type="file" multiple accept="image/jpeg,image/png,image/webp" disabled={busy || gallery.length >= 6} onChange={e => void pick(e, true)}/></label>
    <small>JPG, PNG or WebP · Up to 15 MB per original photo.</small>
    {busy && <small role="status">Preparing photos…</small>}{error && <p role="alert" className="error">{error}</p>}
  </div>;
}
