import { Link } from 'react-router-dom';
import {
  CalendarDays,
  Building2,
  Bell,
  Heart,
  ChevronRight,
} from 'lucide-react';

// Link guests to bookings, favourites, notifications, and hotel branches.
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

          <ChevronRight size={20} />
        </Link>
      ))}
    </div>
  );
}
