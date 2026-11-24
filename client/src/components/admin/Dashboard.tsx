import {
  BedDouble,
  CalendarDays,
  Building2,
  Users,
  Wallet,
  BarChart3,
} from 'lucide-react';
import { money, type Stats } from '../../lib/api';

// Admin component 1: KPI summary cards.
export function StatsCards({ stats }: { stats: Stats }) {
  const cards = [
    ['Total Bookings', stats.bookings, CalendarDays],
    ['Total Revenue', money(stats.revenue), Wallet],
    ['Total Rooms', stats.rooms, BedDouble],
    ['Total Branches', stats.branches, Building2],
    ['Registered Users', stats.users, Users],
    ['Occupancy Indicator', stats.occupancy + '%', BarChart3],
  ] as const;

  return (
    <div className="stats-grid">
      {cards.map(([label, value, Icon]) => (
        <article className="stat" key={label}>
          <Icon size={22} />
          <p>{label}</p>
          <strong>{value}</strong>
        </article>
      ))}
    </div>
  );
}

// Also exported under the component file's name.
export { StatsCards as Dashboard };
