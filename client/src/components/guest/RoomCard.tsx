import { useState } from 'react';
import { PhotoViewer } from './PhotoViewer';
import {
  Users,
} from 'lucide-react';
import { money, type Room } from '../../lib/api';

// Display room capacity, nightly pricing, and availability; disable selection for unavailable rooms.
export function RoomCard({ room, choose }: { room: Room; choose: (room: Room) => void }) {
  const [active, setActive] = useState(0);
  const [viewer, setViewer] = useState(false);
  const photos = [room.image, ...(room.gallery ?? [])].filter(Boolean);
  return (
    <article className="room-card">
      <button type="button" className="retreat-room-photo" onClick={() => setViewer(true)} disabled={!photos.length} aria-label={`View ${room.name} photos`}>
        <img src={photos[active] || room.image} alt={room.name} />
        {photos.length > 1 && <span>{photos.length} photos</span>}
      </button>
      {viewer && photos.length > 0 && <PhotoViewer photos={photos} name={room.name} start={active} close={() => setViewer(false)} />}
      <div>
        {photos.length > 1 && <div className="room-photo-controls" aria-label="Room photos">{photos.map((_, i) => <button type="button" key={i} aria-label={`Show photo ${i+1}`} aria-pressed={active === i} onClick={() => setActive(i)}>{i+1}</button>)}</div>}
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
