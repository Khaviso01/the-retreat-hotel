import { useState } from 'react';
import {
  Heart,
} from 'lucide-react';
import { send } from '../../lib/api';
import { useApp } from '../../context/AppContext';

// Require sign-in before adding or removing a branch from favourites through the API.
export function FavouriteButton({ branchId }: { branchId: string }) {
  const { user, toast } = useApp();
  const [active, setActive] = useState(false);

  const click = async () => {
    if (!user) {
      toast('Sign in to save your favourites.');
      return;
    }
    try {
      await send('/favourites/' + branchId, active ? 'DELETE' : 'POST');
      setActive(!active);
      toast(active ? 'Removed from favourites.' : 'Added to favourites!');
    } catch (e) {
      toast((e as Error).message);
    }
  };

  return (
    <button
      aria-label={active ? "Remove favourite" : "Add favourite"}
      aria-pressed={active}
      className={'heart-btn ' + (active ? 'liked' : '')}
      onClick={click}
    >
      <Heart size={20} fill={active ? 'currentColor' : 'none'} />
    </button>
  );
}
