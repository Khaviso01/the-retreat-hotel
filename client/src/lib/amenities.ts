import { Wifi, Waves, Utensils, Dumbbell, Flower2, Car, Snowflake, ConciergeBell, WashingMachine, Bus, Coffee, Binoculars, Accessibility, BriefcaseBusiness, PawPrint, CircleCheck } from 'lucide-react';

// Stable catalogue IDs and exact aliases keep icons independent of list order.
export const amenityCatalogue = [
  { id: 'wifi', label: 'Free Wi-Fi', icon: Wifi, aliases: ['free wifi'] },
  { id: 'wifi-general', label: 'Wi-Fi', icon: Wifi, aliases: ['wifi', 'wireless internet', 'internet'] },
  { id: 'pool', label: 'Swimming Pool', icon: Waves, aliases: ['pool'] },
  { id: 'restaurant', label: 'Restaurant', icon: Utensils, aliases: [] },
  { id: 'gym', label: 'Gym', icon: Dumbbell, aliases: ['fitness centre', 'fitness center'] },
  { id: 'spa', label: 'Spa', icon: Flower2, aliases: [] },
  { id: 'parking', label: 'Parking', icon: Car, aliases: [] },
  { id: 'free-parking', label: 'Free Parking', icon: Car, aliases: [] },
  { id: 'ac', label: 'Air Conditioning', icon: Snowflake, aliases: ['ac', 'aircon'] },
  { id: 'room-service', label: 'Room Service', icon: ConciergeBell, aliases: [] },
  { id: 'laundry', label: 'Laundry Service', icon: WashingMachine, aliases: ['laundry'] },
  { id: 'shuttle', label: 'Airport Shuttle', icon: Bus, aliases: [] },
  { id: 'breakfast', label: 'Breakfast', icon: Coffee, aliases: [] },
  { id: 'safari', label: 'Safari', icon: Binoculars, aliases: [] },
  { id: 'accessible', label: 'Wheelchair Access', icon: Accessibility, aliases: ['wheelchair accessible'] },
  { id: 'business', label: 'Business Centre', icon: BriefcaseBusiness, aliases: ['business center'] },
  { id: 'pets', label: 'Pet Friendly', icon: PawPrint, aliases: [] },
];
const normalize = (value: string) => value.toLowerCase().replace(/[^a-z0-9]/g, '');
// Resolve a stored amenity to its catalogue entry.
export function findAmenity(value: string) {
  return amenityCatalogue.find(a => [a.label, ...a.aliases].some(name => normalize(name) === normalize(value)));
}
// Normalize amenity names for matching.
export function amenityKey(value: string) {
  return findAmenity(value)?.id ?? `custom:${value.trim().toLowerCase()}`;
}
// Resolve the catalogue icon with a fallback for unknown amenities.
export function amenityIcon(value: string) { return findAmenity(value)?.icon ?? CircleCheck; }
// Remove duplicate amenities using their normalized names.
export function uniqueAmenities(values: string[]) {
  const seen = new Set<string>();
  return values.map(v => v.trim()).filter(v => {
    const key = amenityKey(v);
    if (!v || seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}
