import {
  CheckCircle,
} from 'lucide-react';
import { money, type Room, type Booking, type User } from '../../lib/api';
import { Status } from '../shared/Shared';

// Present guest reservations with booking details and status management controls.
export function BookingsTable({
  bookings,
  rooms,
  users,
  usersLoaded,
  onCancel,
  onApprove,
  onVerify,
  busyId,
}: {
  bookings: Booking[];
  rooms: Room[];
  users: User[];
  usersLoaded: boolean;
  onApprove: (b: Booking) => void;
  onCancel: (b: Booking) => void;
  onVerify: (b: Booking) => void;
  busyId: string | null;
}) {
  // Match reservations to the customer account using its stored ID.
  const customerNames = new Map(users.map(user => [user.id, user.name]));
  return (
    <div className="table-wrap manage-bookings-table">
      <table>
        <thead>
          <tr>
            <th>Reference</th>
            <th>Customer</th>
            <th>Room</th>
            <th>Check-in</th>
            <th>Check-out</th>
            <th>Guests</th>
            <th>Total</th>
            <th>Status</th>
            <th>Payment</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {bookings.map((b) => (
            <tr key={b.id}>
              <td>{b.id}</td>
              <td className="booking-customer">{customerNames.get(b.userId) || (usersLoaded ? 'Unknown customer' : 'Name unavailable')}</td>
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
              <td><Status value={b.paymentStatus === 'success' ? 'success' : b.paymentStatus || 'Unknown'} /></td>
              
<td>
  <div className="table-actions">
    {b.status === 'pending' && b.paymentStatus !== 'success' && (
      <button
        className="table-action"
        disabled={busyId !== null}
        onClick={() => onVerify(b)}
      >
        <CheckCircle size={17} />
        {busyId === b.id ? 'Verifying…' : 'Verify Payment'}
      </button>
    )}

    {b.status === 'pending' && b.paymentStatus === 'success' && (
      <button className="table-action" disabled={busyId !== null} onClick={() => onApprove(b)}>
        <CheckCircle size={17} /> Approve Booking
      </button>
    )}
    {b.status !== 'cancelled' && (
      <button
        className="table-action red"
        disabled={busyId !== null}
        onClick={() => onCancel(b)}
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

export { BookingsTable as AdminBookings };
