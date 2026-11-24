import {
  CheckCircle,
} from 'lucide-react';

// Admin component 11: confirmation and feedback panel.
export function AdminFeedback({ message }: { message: string }) {
  return (
    <div className="admin-feedback">
      <CheckCircle size={22} />
      {message}
    </div>
  );
}

// Also exported under the component file's name.
export { AdminFeedback as AdminReviews };
