import { type Room } from '../../lib/api';

// Check-in / check-out / guests form panel used on the checkout page.
// It renders inside the checkout <form>, so the submit button triggers the page's onSubmit.
export function BookingForm({
  room,
  checkIn,
  checkOut,
  guests,
  busy,
  locked,
  onCheckInChange,
  onCheckOutChange,
  onGuestsChange,
}: {
  room: Room;
  checkIn: string;
  checkOut: string;
  guests: number;
  busy: boolean;
  // True once a pending booking exists, so the stay details can no longer be edited.
  locked: boolean;
  onCheckInChange: (v: string) => void;
  onCheckOutChange: (v: string) => void;
  onGuestsChange: (v: number) => void;
}) {
  return (
    <div className="panel">
      <h2>Guest & Stay Details</h2>

      <div className="form-grid">
        <label>
          Check-in
          <input
            type="date"
            required
            min={new Date().toISOString().slice(0, 10)}
            value={checkIn}
            disabled={busy || locked}
            onChange={(e) => onCheckInChange(e.target.value)}
          />
        </label>

        <label>
          Check-out
          <input
            type="date"
            required
            min={checkIn || new Date().toISOString().slice(0, 10)}
            value={checkOut}
            disabled={busy || locked}
            onChange={(e) => onCheckOutChange(e.target.value)}
          />
        </label>

        <label>
          Guests
          <input
            type="number"
            min="1"
            max={room.capacity}
            required
            value={guests}
            disabled={busy || locked}
            onChange={(e) => onGuestsChange(Number(e.target.value))}
          />
        </label>
      </div>

      <button
        type="submit"
        className="btn wide"
        disabled={busy}
      >
        {busy ? 'Redirecting to Paystack...' : 'Proceed to Secure Payment'}
      </button>

      <p className="muted">
        You will be redirected to Paystack to complete your
        payment securely. Your booking will be confirmed
        after successful payment verification.
      </p>
    </div>
  );
}
