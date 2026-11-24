import {
  CheckCircle,
} from 'lucide-react';
import { money, type Room, type Booking } from '../../lib/api';
import { Status } from '../shared/Shared';

// Admin component 5: booking management table.
export function BookingsTable({
  bookings,
  rooms,
  onStatus,
}: {
  bookings: Booking[];
  rooms: Room[];
  onStatus: (b: Booking, status: Booking['status']) => void;
}) {
  return (
    <div className="table-wrap">
      <table>
        <thead>
          <tr>
            <th>Reference</th>
            <th>Room</th>
            <th>Check-in</th>
            <th>Check-out</th>
            <th>Guests</th>
            <th>Total</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {bookings.map((b) => (
            <tr key={b.id}>
              <td>{b.id}</td>
              <td>
                {rooms.find((r) => r.id === b.roomId)?.name || 'Room removed'}
              </td>
              <td>{b.checkIn}</td>
              <td>{b.checkOut}</td>
              <td>{b.guests}</td>
              <td>{money(b.total)}</td>
              <td>
                <Status value={b.status} />
              </td>
              
<td>
  <div className="table-actions">
    {b.status === 'pending' && (
      <button
        className="table-action"
        onClick={() => onStatus(b, 'confirmed')}
      >
        <CheckCircle size={17} />
        Approve
      </button>
    )}

    {b.status !== 'cancelled' && (
      <button
        className="table-action red"
        onClick={() => onStatus(b, 'cancelled')}
      >
        Cancel
      </button>
    )}
  </div>
</td>

            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

// Also exported under the component file's name.
export { BookingsTable as AdminBookings };
