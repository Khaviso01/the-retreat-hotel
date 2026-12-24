import {
  Bell,
} from 'lucide-react';
import { type Notice } from '../../lib/api';

// Display a notification with its timestamp and an action to mark unread messages as read.
export function NotificationCard({
  notice,
  onRead,
}: {
  notice: Notice;
  onRead: () => void;
}) {
  return (
    <article className={'notification ' + (!notice.read ? 'unread' : '')}>
      <Bell size={22} />
      <div>
        <h3>{notice.title}</h3>
        <p>{notice.message}</p>
        <small>{new Date(notice.createdAt).toLocaleString()}</small>
      </div>
      {!notice.read && (
        <button className="text-btn" onClick={onRead}>
          Mark read
        </button>
      )}
    </article>
  );
}
