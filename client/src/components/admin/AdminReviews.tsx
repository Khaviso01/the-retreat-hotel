import {
  CheckCircle,
} from 'lucide-react';

// Show feedback messages with a confirmation indicator.
export function AdminFeedback({ message }: { message: string }) {
  return (
    <div className="admin-feedback">
      <CheckCircle size={22} />
      {message}
    </div>
  );
}

export { AdminFeedback as AdminReviews };
