import { Link } from 'react-router-dom';
import { Compass } from 'lucide-react';
import EmptyState from '../components/EmptyState';

export default function NotFoundPage() {
  return (
    <div className="card">
      <EmptyState
        icon={Compass}
        title="Page not found"
        description="The page you are looking for does not exist or may have been moved."
        action={
          <Link to="/" className="btn btn-primary">
            Back to Dashboard
          </Link>
        }
      />
    </div>
  );
}
