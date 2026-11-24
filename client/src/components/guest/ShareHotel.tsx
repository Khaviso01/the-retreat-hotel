import {
  Share2,
} from 'lucide-react';
import { type Branch } from '../../lib/api';
import { useApp } from '../../context/AppContext';

// Guest component 12: sharing button.
export function ShareHotel({ branch }: { branch: Branch }) {
  const { toast } = useApp();

  return (
    <button
      className="icon-button"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(window.location.href);
          toast('Hotel link copied!');
        } catch {
          toast('Copy the URL from your browser.');
        }
      }}
    >
      <Share2 size={18} /> Share
    </button>
  );
}
