import { money, type Room } from '../../lib/api';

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
