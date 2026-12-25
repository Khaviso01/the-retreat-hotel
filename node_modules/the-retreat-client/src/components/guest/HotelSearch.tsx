import { useState, type FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Search,
} from 'lucide-react';
import { type Branch } from '../../lib/api';

// Collect destination, stay dates, guest count, and budget for hotel searches.
export function SearchWidget({ branches }: { branches: Branch[] }) {
  const navigate = useNavigate();

  const [city, setCity] = useState('');
  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  const [guests, setGuests] = useState(2);
  const [rooms, setRooms] = useState(1);

  const [maxPrice, setMaxPrice] = useState('');
  const [error, setError] = useState('');

  const today = new Date().toLocaleDateString('en-CA');

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError('');

    if (Boolean(checkIn) !== Boolean(checkOut)) {
      setError('Please select both check-in and check-out dates.');
      return;
    }

    if (checkIn && checkOut && checkOut <= checkIn) {
      setError('Check-out must be after check-in.');
      return;
    }

    const params = new URLSearchParams({
      city,
      checkIn,
      checkOut,
      guests: String(guests),
      rooms: String(rooms),
      maxPrice,
      sort: 'price_asc'
    });

    navigate(`/branches?${params.toString()}`);
  };

  return (
    <form className="search-widget" onSubmit={submit}>
      <label>
        <span>City</span>
        <select
          value={city}
          onChange={(e) => setCity(e.target.value)}
        >
          <option value="">All Cities</option>
          {[...new Set(branches.map((b) => b.city))].map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
      </label>

      <label>
        <span>Check-in</span>
        <input
          aria-label="Check-in"
          type="date"
          min={today}
          value={checkIn}
          onChange={(e) => {
            setCheckIn(e.target.value);
            if (checkOut && e.target.value >= checkOut) {
              setCheckOut('');
            }
          }}
        />
      </label>

      <label>
        <span>Check-out</span>
        <input
          aria-label="Check-out"
          type="date"
          min={checkIn || today}
          value={checkOut}
          onChange={(e) => setCheckOut(e.target.value)}
        />
      </label>

      <label className="compact">
        <span>Guests / Rooms</span>
        <div className="two-inputs">
          <input
            aria-label="Guests"
            type="number"
            min={1}
            max={10}
            value={guests}
            onChange={(e) => setGuests(Number(e.target.value))}
          />
          <input
            aria-label="Rooms"
            type="number"
            min={1}
            max={5}
            value={rooms}
            onChange={(e) => setRooms(Number(e.target.value))}
          />
        </div>
      </label>

      <label>
        <span>Max Price / Night (R)</span>
        <input
          type="number"
          min="0"
          placeholder="Any maximum"
          value={maxPrice}
          onChange={(e) => setMaxPrice(e.target.value)}
        />
      </label>

      {error && <p role="alert">{error}</p>}

      <button className="btn" type="submit">
        <Search size={17} /> Find Rooms
      </button>
    </form>
  );
}

export { SearchWidget as HotelSearch };
