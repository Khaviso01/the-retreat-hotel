import { type Branch } from '../../lib/api';

// Combine the branch image with supporting room and pool photography.
export function HotelGallery({ branch }: { branch: Branch }) {
  return (
    <div className="gallery">
      <img src={branch.image} alt={branch.name} />
      <img
        src="https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=900&q=80"
        alt="Hotel room"
      />
      <img
        src="https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=900&q=80"
        alt="Resort pool"
      />
    </div>
  );
}
