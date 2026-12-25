import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { Brand } from '../shared/Shared';

// Keep guest navigation consistent across desktop and mobile layouts.
export function GuestNav() {
  const { user } = useApp();
  const location = useLocation();
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);

  // Close the mobile menu when navigation changes, including browser history.
  useEffect(() => { setOpen(false); }, [location]);
  useEffect(() => {
    if (!open) return;
    const close = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
        toggle.current?.focus();
      }
    };
    window.addEventListener('keydown', close);
    return () => window.removeEventListener('keydown', close);
  }, [open]);

  const links = [
    { to: '/', label: 'Home' },
    { to: '/branches', label: 'Branches' },
  ];

  return (
    <nav className="guest-nav" aria-label="Main navigation">
      <Brand variant="guest" />
      <div id="guest-navigation-links" className={`nav-links${open ? ' is-open' : ''}`}>
        {links.map(({ to, label }) => (
          <NavLink key={to} to={to} end={to === '/'} onClick={() => setOpen(false)}>
            {label}
          </NavLink>
        ))}
      </div>
      <div className="guest-nav-actions">
        <Link className="btn guest-profile-button" to={user ? "/profile" : "/login?next=%2Fprofile"} onClick={() => setOpen(false)}>Profile</Link>
        <button ref={toggle} type="button" className="guest-menu-toggle" aria-label={open ? 'Close navigation' : 'Open navigation'} aria-expanded={open} aria-controls="guest-navigation-links" onClick={() => setOpen(value => !value)}>
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>
    </nav>
  );
}

export { GuestNav as GuestNavbar };
