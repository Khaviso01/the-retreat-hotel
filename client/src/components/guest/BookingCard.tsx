import { Link } from 'react-router-dom';
import { money, type Room, type Booking } from '../../lib/api';
import { Status } from '../shared/Shared';

// Summarize a reservation and link to its full booking details.
export function BookingCard({ booking, room }: { booking: Booking; room?: Room }) {
  return (
    <article className="booking-card">
      {room?.image ? <img src={room.image} alt={room.name} /> : <div className="booking-card-placeholder" aria-hidden="true" />}
      <div className="booking-card-body">
        <h3>{room?.name || 'Room'}</h3>
        <p>
          {booking.checkIn} → {booking.checkOut}
        </p>
        <p>
          {booking.guests} {booking.guests === 1 ? 'guest' : 'guests'}
        </p>
        <div className="booking-card-total"><span>Total</span><strong>{money(booking.total)}</strong></div>
        <div className="booking-card-actions">
        {booking.stayCompleted ? <span>Stay completed</span> : <Status value={booking.status} />}
        {booking.reviewed && <span className="muted">Review submitted</span>}
        {booking.canReview && <Link className="btn small" to={'/bookings/' + booking.id + '#review'}>Leave a Review</Link>}
        <Link className="btn outline small" to={'/bookings/' + booking.id}>
          View Details
        </Link>
        </div>
      </div>
    </article>
  );
}
