import { Link } from 'react-router-dom';
import {
  Briefcase,
  Calendar,
  Eye,
  MapPin,
  Pencil,
  Trash2,
} from 'lucide-react';
import { formatDate, getCompanyInitials } from '../utils/formatters';
import StatusBadge from './StatusBadge';

export default function ApplicationCard({ application, onDelete }) {
  return (
    <article className="app-card">
      <div className="app-card-header">
        <div className="company-cell">
          <div className="company-avatar" aria-hidden="true">
            {getCompanyInitials(application.companyName)}
          </div>
          <div>
            <div className="app-card-company">{application.companyName}</div>
            <Link to={`/applications/${application._id}`}>
              <h3 className="app-card-title">{application.jobTitle}</h3>
            </Link>
          </div>
        </div>
        <StatusBadge status={application.status} />
      </div>

      <div className="app-card-meta">
        <span className="meta-item">
          <Briefcase size={14} />
          {application.jobType}
        </span>
        {application.location ? (
          <span className="meta-item">
            <MapPin size={14} />
            {application.location}
          </span>
        ) : null}
        <span className="meta-item">
          <Calendar size={14} />
          {formatDate(application.applicationDate)}
        </span>
      </div>

      <div className="app-card-footer">
        <Link
          to={`/applications/${application._id}`}
          className="btn btn-secondary btn-sm"
        >
          <Eye size={14} />
          View Details
        </Link>
        <div className="row-actions">
          <Link
            to={`/applications/${application._id}/edit`}
            className="btn-icon"
            title="Edit application"
            aria-label={`Edit ${application.companyName} ${application.jobTitle}`}
          >
            <Pencil size={16} />
          </Link>
          {onDelete ? (
            <button
              type="button"
              className="btn-icon danger"
              title="Delete application"
              aria-label={`Delete ${application.companyName} ${application.jobTitle}`}
              onClick={() => onDelete(application)}
            >
              <Trash2 size={16} />
            </button>
          ) : null}
        </div>
      </div>
    </article>
  );
}
