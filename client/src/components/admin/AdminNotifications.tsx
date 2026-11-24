import { useState } from 'react';
import {
  Bell,
} from 'lucide-react';

// Admin component 9: notification composer.
export function NotificationComposer({
  onSend,
}: {
  onSend: (title: string, message: string) => Promise<void>;
}) {
  const [title, setTitle] = useState('');
  const [message, setMessage] = useState('');

  return (
    <form
      className="form-grid"
      onSubmit={async (e) => {
        e.preventDefault();
        await onSend(title, message);
        setTitle('');
        setMessage('');
      }}
    >
      <label className="full">
        Notification Title
        <input
          required
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
      </label>
      <label className="full">
        Message
        <textarea
          required
          rows={5}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        />
      </label>
      <div className="full">
        <button className="btn">
          <Bell size={16} /> Send to All Guests
        </button>
      </div>
    </form>
  );
}

// Also exported under the component file's name.
export { NotificationComposer as AdminNotifications };
