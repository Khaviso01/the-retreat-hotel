import { NavLink } from 'react-router-dom';
import {
  Bell,
  Building2,
  CalendarDays,
  Heart,
  House,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { Brand } from '../shared/Shared';

// Guest-facing top navigation bar (logo, page links and profile / sign-in button).
export function GuestNav() {
  const { user } = useApp();

  return (
    <nav className="guest-nav">
     <Brand variant="guest" />

      <div className="nav-links">
        <NavLink to="/" end title="Home">
          <House size={18} />
        </NavLink>

        <NavLink to="/branches" title="Branches">
          <Building2 size={18} />
        </NavLink>

        <NavLink to="/bookings" title="Bookings">
          <CalendarDays size={18} />

        </NavLink>

        <NavLink to="/favourites" title="Favourites">
          <Heart size={18} />
        </NavLink>

        <NavLink to="/notifications" title="Notifications">
          <Bell size={18} />
        </NavLink>

        <NavLink to={user ? '/profile' : '/login'}>
          <span className="btn">{user ? 'Profile' : 'Sign In'}</span>
        </NavLink>
      </div>
    </nav>
  );
}

// Also exported under the component file's name.
export { GuestNav as GuestNavbar };
