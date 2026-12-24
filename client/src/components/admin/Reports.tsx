import { useState } from 'react';
import { money, type Booking } from '../../lib/api';

// Match the dashboard revenue definition: confirmed bookings by creation month.
export function RevenueChart({ bookings }: { bookings: Booking[] }) {
  const [active, setActive] = useState<string | null>(null);
  const today = new Date();
  const months = Array.from({ length: 12 }, (_, index) => {
    const date = new Date(today.getFullYear(), today.getMonth() - (11 - index), 1);
    const matching = bookings.filter(b => {
      const created = new Date(b.createdAt);
      return b.status === 'confirmed' && created.getFullYear() === date.getFullYear() && created.getMonth() === date.getMonth();
    });
    return { key: `${date.getFullYear()}-${date.getMonth()}`, label: date.toLocaleDateString('en-ZA', { month: 'short', year: '2-digit' }), fullLabel: date.toLocaleDateString('en-ZA', { month: 'long', year: 'numeric' }), revenue: matching.reduce((sum, b) => sum + b.total, 0), count: matching.length };
  });
  const max = Math.max(1, ...months.map(m => m.revenue));
  const selected = months.find(m => m.key === active);
  return <div className="report-chart revenue-chart">
    <h3>Monthly Revenue</h3>
    <div className="revenue-caption">Confirmed bookings · Last 12 months</div>
    <div className="revenue-tooltip" style={selected ? undefined : { visibility: 'hidden' }} aria-live="polite">{selected ? <><span>{selected.fullLabel} · {selected.count} bookings</span><strong>{money(selected.revenue)}</strong></> : null}</div>
    <div className="revenue-scroll"><div className="revenue-bars" onMouseLeave={() => setActive(null)}>
      {months.map(m => <button type="button" key={m.key} className={`revenue-column ${active === m.key ? 'is-active' : ''}`} aria-label={`${m.fullLabel}: ${money(m.revenue)}, ${m.count} confirmed bookings`} onMouseEnter={() => setActive(m.key)} onFocus={() => setActive(m.key)} onBlur={() => setActive(null)} onClick={() => setActive(m.key)}>
        <div className="revenue-track"><span style={{ height: `${m.revenue ? Math.max(2, m.revenue / max * 100) : 0}%` }} /></div><small>{m.label}</small>
      </button>)}
    </div></div>
  </div>;
}
export { RevenueChart as Reports };
