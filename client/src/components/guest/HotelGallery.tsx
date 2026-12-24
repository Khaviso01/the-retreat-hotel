import { type Branch } from '../../lib/api';

// Show only photos belonging to this branch.
export function HotelGallery({ branch }: { branch: Branch }) {
  const photos = [branch.image, ...(branch.gallery ?? [])].filter(Boolean);
  return <div className="hotel-photo-grid">{photos.map((src, i) => <img key={i} src={src} alt={`${branch.name} — photo ${i+1}`} loading={i === 0 ? 'eager' : 'lazy'} />)}</div>;
}
