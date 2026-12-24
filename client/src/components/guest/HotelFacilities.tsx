import { amenityIcon, amenityKey, uniqueAmenities } from '../../lib/amenities';

// Resolve each icon from the shared catalogue, never from its list position.
export function Amenities({ items }: { items: string[] }) {
  return <div className="amenities">
    {uniqueAmenities(items).map(name => {
      const Icon = amenityIcon(name);
      return <span key={amenityKey(name)}><Icon size={20}/>{name}</span>;
    })}
  </div>;
}
export { Amenities as HotelFacilities };
