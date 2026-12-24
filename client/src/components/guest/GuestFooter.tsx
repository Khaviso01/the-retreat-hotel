import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { Link } from 'react-router-dom';
import RetreatLogoWhite from '../../../assets/the-retreat-logo-white.png';
import { api, type Branch } from '../../lib/api';

// Group guest navigation and load destinations only when requested.
export function GuestFooter() {
  const [destinations, setDestinations] = useState<string[] | null>(null);
  const [loading, setLoading] = useState(false);
  const [failed, setFailed] = useState(false);

  async function loadDestinations() {
    if (destinations !== null || loading) return;
    setLoading(true);
    setFailed(false);
    try {
      const branches = await api<Branch[]>('/branches');
      setDestinations([...new Set(branches.map(branch => branch.city.trim()).filter(Boolean))].sort());
    } catch {
      setFailed(true);
    } finally {
      setLoading(false);
    }
  }

  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-intro">
          {/* Link the existing white brand logo back to the guest homepage. */}
          <Link to="/" className="footer-logo" aria-label="The Retreat Hotels & Suites home">
            <img src={RetreatLogoWhite} alt="The Retreat Hotels & Suites" />
          </Link>
          <p>Thoughtful stays across South Africa.</p>
        </div>
        <nav className="footer-links" aria-label="Explore The Retreat">
          <h2>Explore</h2>
          <Link to="/branches">Our hotels</Link>
          <Link to="/reviews">Guest reviews</Link>
        </nav>
      </div>

      {/* Use live branch locations instead of hard-coded destination links. */}
      <details className="footer-destinations" onToggle={event => {
        if (event.currentTarget.open) void loadDestinations();
      }}>
        <summary>
          <span>Destinations</span>
          <ChevronDown size={20} aria-hidden="true" />
        </summary>
        <div className="footer-destination-list" aria-live="polite">
          {loading && <p>Loading destinations…</p>}
          {failed && <button type="button" onClick={() => void loadDestinations()}>Unable to load destinations. Retry</button>}
          {destinations?.length === 0 && <p>No destinations available.</p>}
          {destinations?.map(city => (
            <Link key={city} to={`/branches?city=${encodeURIComponent(city)}`}>{city}</Link>
          ))}
        </div>
      </details>

      <div className="footer-copy">
        <span>© {new Date().getFullYear()} The Retreat Hotels &amp; Suites. All rights reserved.</span>
        <div className="footer-copy-links">
          <span>South Africa</span>
          <Link to="/admin">Administrator Access</Link>
        </div>
      </div>
    </footer>
  );
}
