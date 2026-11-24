import {
  Search,
} from 'lucide-react';

// Admin component 2: search bar.
export function AdminSearch({
  value,
  onChange,
  placeholder = 'Search...',
}: {
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
}) {
  return (
    <label className="admin-search">
      <Search size={18} />
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
      />
    </label>
  );
}

// Also exported under the component file's name.
export { AdminSearch as Heading };
