import {
  Users,
} from 'lucide-react';
import { money, type Room } from '../../lib/api';

// Display room capacity, nightly pricing, and availability; disable selection for unavailable rooms.
export function RoomCard({ room, choose }: { room: Room; choose: (room: Room) => void }) {
  return (
    <article className="room-card">
      <img src={room.image} alt={room.name} />
      <div>
        <h3>{room.name}</h3>
        <p>{room.description}</p>
        <span className="muted">
          <Users size={15} /> Up to {room.capacity} guests
        </span>
        <strong>
          {money(room.price)}
          <small> / night</small>
        </strong>
        <button
          className="btn small"
          disabled={!room.available}
          onClick={() => choose(room)}
        >
          {room.available ? 'Select Room' : 'Unavailable'}
        </button>
      </div>
    </article>
  );
}
