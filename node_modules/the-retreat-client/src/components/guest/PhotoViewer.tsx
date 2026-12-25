import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';

// Native modal dialog keeps keyboard focus inside the viewer.
export function PhotoViewer({ photos, name, start, close }: { photos: string[]; name: string; start: number; close: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [active, setActive] = useState(start);
  // Wrap navigation so the first and last photographs remain connected.
  const move = (step: number) => setActive(i => (i + step + photos.length) % photos.length);
  // Lock background scrolling while the modal is open and restore it on close.
  useEffect(() => {
    const node = dialog.current;
    node?.showModal();
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { node?.close(); document.body.style.overflow = previous; };
  }, []);
  return <dialog ref={dialog} className="retreat-photo-viewer" aria-label={`${name} photo gallery`} onCancel={e => { e.preventDefault(); close(); }} onClick={e => { if (e.target === e.currentTarget) close(); }} onKeyDown={e => { if (e.key === 'ArrowLeft') { e.preventDefault(); move(-1); } if (e.key === 'ArrowRight') { e.preventDefault(); move(1); } }}>
    <div className="retreat-viewer-top"><span>{name}</span><button type="button" aria-label="Close gallery" onClick={close}><X /></button></div>
    <div className="retreat-viewer-stage">
      {photos.length > 1 && <button type="button" aria-label="Previous photo" onClick={() => move(-1)}><ChevronLeft /></button>}
      <img src={photos[active]} alt={`${name} — photo ${active + 1}`} />
      {photos.length > 1 && <button type="button" aria-label="Next photo" onClick={() => move(1)}><ChevronRight /></button>}
    </div>
    <div className="retreat-viewer-count" aria-live="polite">{active + 1} / {photos.length}</div>
    {photos.length > 1 && <div className="retreat-viewer-thumbs">{photos.map((src, i) => <button type="button" key={i} aria-label={`View photo ${i + 1}`} aria-pressed={i === active} onClick={() => setActive(i)}><img src={src} alt="" /></button>)}</div>}
  </dialog>;
}
