import {
  Bell,
} from 'lucide-react';
import { type Notice } from '../../lib/api';

// Guest component 10: individual notification.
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
