import {
  Wifi,
  Waves,
  Coffee,
  Dumbbell,
} from 'lucide-react';

// Guest component 5: hotel amenities.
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

// Also exported under the component file's name.
export { Amenities as HotelFacilities };
