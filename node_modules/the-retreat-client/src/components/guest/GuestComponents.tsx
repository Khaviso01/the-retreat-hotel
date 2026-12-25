import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  CalendarDays,
  Heart,
  MapPin,
  Share2,
  Users,
  Bell,
  CheckCircle,
  Star,
  Building2
} from 'lucide-react';
import { api, send, money, type Branch, type Room, type Booking, type Notice } from '../../lib/api';
import { useApp } from '../../context/AppContext';
import { Stars, Status } from '../shared/Shared';

// Reuse the same search form across guest components.
export { SearchWidget } from './HotelSearch';

// Present branch photography and hotel details with navigation to the property.
export function BranchCard({ branch }: { branch: Branch }) {
  const reviewCount = branch.reviewCount ?? 0;

  return (
    <article className="branch-card">
      <Link to={'/branches/' + branch.id}>
        <img src={branch.image} alt={branch.name} />
      </Link>

      <div className="branch-body">
        <div className="flex-between">

          <div className="branch-rating">
            {/* Yellow star always remains visible */}
            <Star
              size={18}
              fill="#FACC15"
              color="#FACC15"
            />

            {/* Dynamic rating and review count */}
            {reviewCount > 0 ? (
              <>
                <span className="rating-value">
                  {branch.rating.toFixed(1)}
                </span>

                <span className="muted">
                  ({reviewCount} {reviewCount === 1 ? 'review' : 'reviews'})
                </span>
              </>
            ) : (
              <span className="muted">Not yet rated</span>
            )}
          </div>


          <FavouriteButton branchId={branch.id} />
        </div>

        <h3>{branch.name}</h3>

        <p>
          <MapPin size={14} />
          {branch.address}
        </p>

        <Link className="btn small" to={'/branches/' + branch.id}>
          Explore Hotel
        </Link>
      </div>
    </article>
  );
}


// Require sign-in before adding or removing a branch from favourites through the API.
export function FavouriteButton({ branchId }: { branchId: string }) {
  const { user, toast } = useApp();
  const [active, setActive] = useState(false);

  const click = async () => {
    if (!user) {
      toast('Sign in to save your favourites.');
      return;
    }
    try {
      await send('/favourites/' + branchId, active ? 'DELETE' : 'POST');
      setActive(!active);
      toast(active ? 'Removed from favourites.' : 'Added to favourites!');
    } catch (e) {
      toast((e as Error).message);
    }
  };

  return (
    <button
      aria-label="Toggle favourite"
      className={'heart-btn ' + (active ? 'liked' : '')}
      onClick={click}
    >
      <Heart size={20} fill={active ? 'currentColor' : 'none'} />
    </button>
  );
}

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

export { Amenities } from './HotelFacilities';

export { HotelGallery } from './HotelGallery';

// Summarize stay dates, guest count, nightly charges, and the service fee before checkout.
export function BookingSummary({
  room,
  checkIn,
  checkOut,
  guests,
}: {
  room: Room;
  checkIn: string;
  checkOut: string;
  guests: number;
}) {
  const nights = Math.max(
    1,
    Math.round((Date.parse(checkOut) - Date.parse(checkIn)) / 86400000) || 1
  );

  return (
    <div className="summary">
      <h3>Booking Details</h3>
      <div className="flex-between">
        <span>{room.name}</span>
        <strong>{money(room.price)}/night</strong>
      </div>
      <div className="flex-between">
        <span>Check-in</span>
        <b>{checkIn}</b>
      </div>
      <div className="flex-between">
        <span>Check-out</span>
        <b>{checkOut}</b>
      </div>
      <div className="flex-between">
        <span>Guests</span>
        <b>{guests}</b>
      </div>
      <hr />
      <div className="flex-between">
        <span>
          {money(room.price)} × {nights} nights
        </span>
        <b>{money(room.price * nights)}</b>
      </div>
      <div className="flex-between">
        <span>Service fee</span>
        <b>R150</b>
      </div>
      <hr />
      <div className="flex-between total">
        <span>Total</span>
        <strong>{money(room.price * nights + 150)}</strong>
      </div>
    </div>
  );
}

// Render demonstration payment options without collecting real payments.
export function PaymentMethods({
  method,
  setMethod,
}: {
  method: string;
  setMethod: (v: string) => void;
}) {
  return (
    <div className="payment-methods">
      <h3>Select Payment Method</h3>
      {['Card (demo)', 'PayFast (demo)', 'Apple Pay (demo)', 'Google Pay (demo)'].map((m) => (
        <label key={m}>
          <input
            type="radio"
            name="payment"
            checked={method === m}
            onChange={() => setMethod(m)}
          />
          {m}
        </label>
      ))}
      <p className="muted">Demo checkout only. No real payment is collected.</p>
    </div>
  );
}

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

// Display a notification with its timestamp and an action to mark unread messages as read.
export function NotificationCard({
  notice,
  onRead,
}: {
  notice: Notice;
  onRead: () => void;
}) {
  return (
    <article className={'notification ' + (!notice.read ? 'unread' : '')}>
      <Bell size={22} />
      <div>
        <h3>{notice.title}</h3>
        <p>{notice.message}</p>
        <small>{new Date(notice.createdAt).toLocaleString()}</small>
      </div>
      {!notice.read && (
        <button className="text-btn" onClick={onRead}>
          Mark read
        </button>
      )}
    </article>
  );
}

// Link guests to bookings, favourites, notifications, and hotel branches.

// Provide navigation to guest account features.
export function ProfileLinks() {
  const links = [
    {
      to: '/bookings',
      label: 'View Bookings',
      icon: CalendarDays,
    },
    {
      to: '/favourites',
      label: 'Favourites',
      icon: Heart,
    },
    {
      to: '/notifications',
      label: 'Notifications',
      icon: Bell,
    },
    {
      to: '/branches',
      label: 'Branches',
      icon: Building2,
    },
  ];

  return (
    <div className="profile-links">
      {links.map(({ to, label, icon: Icon }) => (
        <Link key={to} to={to}>
          <span className="profile-link-left">
            <Icon size={20} />
            <span>{label}</span>
          </span>


        </Link>
      ))}
    </div>
  );
}


// Copy the current hotel URL to the clipboard and report the result.
export function ShareHotel({ branch }: { branch: Branch }) {
  const { toast } = useApp();

  return (
    <button
      className="icon-button"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(window.location.href);
          toast('Hotel link copied!');
        } catch {
          toast('Copy the URL from your browser.');
        }
      }}
    >
      <Share2 size={18} /> Share
    </button>
  );
}