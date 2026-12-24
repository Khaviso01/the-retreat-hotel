import {
  Settings,
} from 'lucide-react';

// Summarize currency, role-based access, and room management settings.
export function SettingsPanel() {
  return (
    <div className="settings-panel">
      <Settings size={25} />
      <h3>Admin Settings</h3>
      <p>
        Room prices are shown in South African Rands (ZAR). Admin accounts are
        protected by role-based API access.
      </p>
      <p>
        Use the Room Management screen to update availability, rates, and
        images.
      </p>
    </div>
  );
}

export { SettingsPanel as Settings };
