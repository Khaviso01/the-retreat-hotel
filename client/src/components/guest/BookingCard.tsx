import { Link } from 'react-router-dom';
import { money, type Room, type Booking } from '../../lib/api';
import { Status } from '../shared/Shared';

// Summarize a reservation and link to its full booking details.
export function BookingCard({ booking, room }: { booking: Booking; room?: Room }) {
  return (
    <article className="booking-card">
      <img src={room?.image} alt="Reserved room" />
      <div>
        <h3>{room?.name || 'Room'}</h3>
        <p>
          {booking.checkIn} → {booking.checkOut}
        </p>
        <p>
          {booking.guests} guests • {money(booking.total)}
        </p>
        <Status value={booking.status} />
        <Link className="btn outline small" to={'/bookings/' + booking.id}>
          View Details
        </Link>
      </div>
    </article>
  );
}
