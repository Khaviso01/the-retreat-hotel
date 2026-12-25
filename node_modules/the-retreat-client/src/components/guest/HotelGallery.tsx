import { useState } from 'react';
import { Images } from 'lucide-react';
import { type Branch } from '../../lib/api';
import { PhotoViewer } from './PhotoViewer';

// Display the uploaded branch photos and open the selected image in the viewer.
export function HotelGallery({ branch }: { branch: Branch }) {
  const photos = [...new Set([branch.image, ...(branch.gallery ?? [])].filter(Boolean))];
  const [active, setActive] = useState<number | null>(null);
  if (!photos.length) return null;
  const visible = photos.slice(0, 5);
  return <>
    <div className={`retreat-gallery retreat-gallery-${visible.length}`}>
      {visible.map((src, i) => <button type="button" key={src} className="retreat-gallery-tile" onClick={() => setActive(i)} aria-label={`View ${branch.name} photo ${i + 1}`}><img src={src} alt={`${branch.name} — photo ${i + 1}`} loading={i === 0 ? 'eager' : 'lazy'} /></button>)}
      {photos.length > 1 && <button type="button" className="retreat-gallery-all" onClick={() => setActive(0)}><Images size={16} /> View all {photos.length} photos</button>}
    </div>
    {active !== null && <PhotoViewer photos={photos} name={branch.name} start={active} close={() => setActive(null)} />}
  </>;
}
