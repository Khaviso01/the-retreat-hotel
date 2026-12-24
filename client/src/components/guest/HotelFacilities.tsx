import {
  Wifi,
  Waves,
  Coffee,
  Dumbbell,
} from 'lucide-react';

// Present hotel amenities with accompanying icons.
export function Amenities({ items }: { items: string[] }) {
  const icons = [Wifi, Waves, Coffee, Dumbbell];
  return (
    <div className="amenities">
      {items.map((a, i) => {
        const Icon = icons[i % icons.length];
        return (
          <span key={a}>
            <Icon size={20} />
            {a}
          </span>
        );
      })}
    </div>
  );
}

export { Amenities as HotelFacilities };
