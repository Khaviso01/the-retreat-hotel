import React from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import {
  BedDouble,
  CalendarDays,
  ChartNoAxesCombined,
  Heart,
  House,
  LogOut,
  Menu,
  Users,
  Building2,
  Bell,
  Star,
  ShieldCheck,
  UserRound,
  LogIn,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import RetreatLogo from '../../../assets/the-retreat-logo.png';
import RetreatLogoWhite from '../../../assets/the-retreat-logo-white.png';

// Render the shared hotel identity.
export function Brand({
  variant = 'guest',
}: {
  variant?: 'guest' | 'admin';
}) {
  const logo = variant === 'admin' ? RetreatLogoWhite : RetreatLogo;

  return (
    <Link className={`brand brand-${variant}`} to="/">
      <img src={logo} alt="The Retreat Hotel" />
    </Link>
  );
}


const adminLinks = [
  ['/admin', 'Dashboard', ChartNoAxesCombined],
  ['/admin/rooms', 'Rooms', BedDouble],
  ['/admin/bookings', 'Bookings', CalendarDays],
  ['/admin/branches', 'Branches', Building2],
  ['/admin/users', 'Users', Users],
  ['/admin/reviews', 'Reviews', Star],
  ['/admin/notifications', 'Notifications', Bell],
] as const;

// Provide administrator navigation and access to the customer application.
export function AdminSidebar() {
  const [open, setOpen] = React.useState(false);
  const navigate = useNavigate();

  // Get the currently signed-in administrator.
  const { user, logout, confirm } = useApp();

  // Generate initials from the administrator's name.
  const initials = (user?.name || 'Admin')
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map(name => name.charAt(0).toUpperCase())
    .join('');

  // Confirm before signing out.
  const handleSignOut = () => {
    confirm(
      'Are you sure you want to sign out of the admin dashboard?',
      () => {
        logout();
        setOpen(false);
        navigate('/signed-out');
      },
      { title: 'Sign out', confirmLabel: 'Sign out' }
    );
  };

  return (
    <>
      {/* Mobile sidebar toggle */}
      <button
        type="button"
        className="mobile-menu"
        onClick={() => setOpen(!open)}
        aria-label="Toggle menu"
        aria-expanded={open}
      >
        <Menu />
      </button>

      {open && <button type="button" className="admin-sidebar-backdrop" aria-label="Close navigation" onClick={() => setOpen(false)} />}
      <aside className={'admin-sidebar ' + (open ? 'open' : '')}>

        {/* Sidebar header */}
        <div className="admin-sidebar-header">
          <Brand variant="admin" />
          {/* Divider between profile and sign out */}
          <div className="admin-sidebar-divider" />
          <div className="sidebar-caption">
            ADMINISTRATION
          </div>
        </div>

        {/* Main navigation links */}
        <nav className="admin-sidebar-nav">
          {adminLinks.map(([url, label, Icon]) => (
            <NavLink
              key={url}
              to={url}
              end={url === '/admin'}
              onClick={() => setOpen(false)}
            >
              <Icon size={18} />
              <span>{label}</span>
            </NavLink>
          ))}
        </nav>

        {/* Bottom section: profile and sign out */}
        <div className="admin-sidebar-bottom">

          {/* Administrator profile */}

          {/* Clickable administrator profile */}
          <NavLink
            to="/admin/profile"
            className="admin-sidebar-profile"
            onClick={() => setOpen(false)}
            aria-label="Open administrator profile"
          >
            {/* Profile initials */}
            <div className="admin-profile-avatar">
              {initials}
            </div>

            {/* Profile details */}
            <div className="admin-profile-info">
              <strong>
                {user?.name || 'Administrator'}
              </strong>

              <span>Administrator</span>
            </div>


          </NavLink>


          {/* Divider between profile and sign out */}
          <div className="admin-sidebar-divider" />

          <Link to="/" className="btn-admin-signout admin-customer-link" onClick={() => setOpen(false)}>
            <span>Customer App</span>
          </Link>

          {/* Sign out button */}
          <button
            type="button"
            className="btn-admin-signout"
            onClick={handleSignOut}
          >
            <LogOut size={18} />
            <span>Sign Out</span>
          </button>

        </div>
      </aside>
    </>
  );
}


// Render a consistent page heading.
export function PageTitle({
  title,
  subtitle,
  action,
}: {
  title: string;
  subtitle?: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="page-heading">
      <div>
        <h1>{title}</h1>
        {subtitle && <p>{subtitle}</p>}
      </div>
      {action}
    </div>
  );
}

// Present feedback when no records are available.
export function Empty({ message }: { message: string }) {
  return (
    <div className="empty">
      <ShieldCheck size={30} />
      <p>{message}</p>
    </div>
  );
}

// Present feedback while data is loading.
export function Loading() {
  return <div className="loading" role="status">Loading The Retreat...</div>;
}

// Display the accommodation rating.
export function Stars({ rating }: { rating: number }) {
  return (
    <span className="stars">
      <Star size={15} fill="currentColor" /> {rating.toFixed(1)}
    </span>
  );
}

// Present a readable status indicator.
export function Status({ value }: { value: string }) {
  const statusClass = value
    .toLowerCase()
    .trim()
    .replace(/[\s_]+/g, '-');

  return (
    <span className={`status ${statusClass}`}>
      {value.replace(/[_-]/g, ' ')}
    </span>
  );
}

// Provide compact navigation for smaller screens.
export function BottomNav() {
  return (
    <nav className="bottom-nav">
      <NavLink to="/" end>
        <House />
        Home
      </NavLink>
      <NavLink to="/branches">
        <Building2 />
        Explore
      </NavLink>
      <NavLink to="/bookings">
        <CalendarDays />
        Bookings
      </NavLink>
      <NavLink to="/favourites">
        <Heart />
        Favourites
      </NavLink>
      <NavLink to="/notifications">
        <Bell />
        Alerts
      </NavLink>
      <NavLink to="/profile">
        <UserRound />
        Profile
      </NavLink>
    </nav>
  );
}
