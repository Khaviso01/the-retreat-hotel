import { Star } from 'lucide-react';
import type { Review } from '../../lib/api';

// Present the rating, review text and guest identity in a shared testimonial card.
export function GuestReviewCard({ review }: { review: Review }) {
  const name = review.user?.name?.trim() || 'Guest';
  const initials = name.split(/\s+/).slice(0, 2).map(part => part[0]).join('').toUpperCase();
  const rating = Math.max(0, Math.min(5, review.rating));
  const date = review.createdAt ? new Date(review.createdAt) : null;

  return (
    <article className="guest-review-card">
      <div className="guest-review-top">
        <div className="guest-review-rating" aria-label={`${rating} out of 5 stars`}>
          <span className="guest-review-stars" aria-hidden="true">
            {Array.from({ length: 5 }, (_, i) => (
              <Star key={i} size={15} fill={i < Math.round(rating) ? 'currentColor' : 'none'} />
            ))}
          </span>
          <span aria-hidden="true">{rating.toFixed(1)}</span>
        </div>
        <span className="guest-review-quote" aria-hidden="true">“</span>
      </div>
      <blockquote>{review.text}</blockquote>
      <div className="guest-review-person">
        <span className="guest-review-avatar" aria-hidden="true">{initials}</span>
        <div className="guest-review-meta">
          <strong>{name}</strong>
          {review.verifiedStay && <span>Verified stay</span>}
          {review.branch?.name && <span>{review.branch.name}</span>}
          {date && !Number.isNaN(date.getTime()) && (
            <time dateTime={date.toISOString()}>{date.toLocaleDateString('en-ZA', { day: 'numeric', month: 'short', year: 'numeric' })}</time>
          )}
        </div>
      </div>
    </article>
  );
}
