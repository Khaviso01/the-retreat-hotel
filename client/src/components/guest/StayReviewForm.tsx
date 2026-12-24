import { useState } from 'react';
import { Star } from 'lucide-react';
import { send } from '../../lib/api';
import { useApp } from '../../context/AppContext';

// Collect feedback for a completed reservation; the API independently verifies eligibility.
export function StayReviewForm({ bookingId, onSubmitted }: { bookingId: string; onSubmitted: () => void | Promise<void> }) {
  const [rating, setRating] = useState(0);
  const [text, setText] = useState('');
  const [busy, setBusy] = useState(false);
  const { toast } = useApp();
  return <form id="review" className="stay-review-form" onSubmit={async e => {
    e.preventDefault();
    if (busy || !rating || text.trim().length < 5) return;
    setBusy(true);
    try {
      await send('/reviews', 'POST', { bookingId, rating, text });
      toast('Thank you for sharing your experience.');
      await onSubmitted();
    } catch (error) { toast((error as Error).message); }
    finally { setBusy(false); }
  }}>
    <h2>How was your stay?</h2>
    <div className="stay-review-stars" role="group" aria-label="Rating">
      {[1,2,3,4,5].map(n => <button key={n} type="button" aria-label={`${n} stars`} aria-pressed={rating === n} onClick={() => setRating(n)}><Star size={26} fill={n <= rating ? 'currentColor' : 'none'} /></button>)}
    </div>
    <label>Your review<textarea required minLength={5} maxLength={2000} rows={4} value={text} onChange={e => setText(e.target.value)} placeholder="Tell us about your stay..." /></label>
    <button className="btn" disabled={busy || !rating || text.trim().length < 5}>{busy ? 'Submitting…' : 'Submit Review'}</button>
  </form>;
}
