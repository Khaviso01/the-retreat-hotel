import { Link } from 'react-router-dom';
import {
  MapPin,
  ChevronRight,
  Star,
} from 'lucide-react';
import { type Branch } from '../../lib/api';
import { FavouriteButton } from './FavouriteButton';

// Present branch photography and hotel details with navigation to the property.
export function BranchCard({ branch }: { branch: Branch }) {
  const reviewCount = branch.reviewCount ?? 0;

  return (
    <article className="branch-card">
      <Link to={'/branches/' + branch.id}>
        <img src={branch.image} alt={branch.name} />
      </Link>

      <div className="branch-body">
        <div className="flex-between">

          <div className="branch-rating">
            {/* Yellow star always remains visible */}
            <Star
              size={18}
              fill="#FACC15"
              color="#FACC15"
            />

            {/* Dynamic rating and review count */}
            {reviewCount > 0 ? (
              <>
                <span className="rating-value">
                  {branch.rating.toFixed(1)}
                </span>

                <span className="muted">
                  ({reviewCount} {reviewCount === 1 ? 'review' : 'reviews'})
                </span>
              </>
            ) : (
              <span className="muted">Not yet rated</span>
            )}
          </div>


          <FavouriteButton branchId={branch.id} />
        </div>

        <h3>{branch.name}</h3>

        <p>
          <MapPin size={14} />
          {branch.address}
        </p>

        {branch.description && <p className="branch-description">{branch.description}</p>}

        <Link className="btn small" to={'/branches/' + branch.id}>
          Explore Hotel <ChevronRight size={16} />
        </Link>
      </div>
    </article>
  );
}

export { BranchCard as HotelCard };
