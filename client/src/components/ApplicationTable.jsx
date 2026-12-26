import { Link } from 'react-router-dom';
import { ExternalLink, Eye, Pencil, Trash2 } from 'lucide-react';
import { APPLICATION_STATUSES, STATUS_COLORS } from '../utils/constants';
import {
  formatDate,
  getCompanyInitials,
  getSafeExternalUrl,
} from '../utils/formatters';
import StatusBadge from './StatusBadge';

export default function ApplicationTable({
  applications,
  onStatusChange = null,
  onDelete = null,
  updatingId = null,
  compact = false,
}) {
  return (
    <div className="table-wrapper">
      <table className="applications-table">
        <thead>
          <tr>
            <th>Company</th>
            <th>Job Title</th>
            <th>Type</th>
            <th>Applied Date</th>
            <th>Status</th>
            <th style={{ textAlign: 'right' }}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {applications.map((app) => {
            const safeUrl = getSafeExternalUrl(app.jobPostingUrl);
            const palette = STATUS_COLORS[app.status] || STATUS_COLORS.Applied;

            return (
              <tr key={app._id}>
                <td>
                  <div className="company-cell">
                    <div className="company-avatar" aria-hidden="true">
                      {getCompanyInitials(app.companyName)}
                    </div>
                    <div>
                      <Link
                        to={`/applications/${app._id}`}
                        className="company-name-link"
                      >
                        {app.companyName}
                      </Link>
                      {app.location ? (
                        <span className="job-location-sub">{app.location}</span>
                      ) : null}
                    </div>
                  </div>
                </td>
                <td>
                  <Link to={`/applications/${app._id}`} style={{ fontWeight: 500 }}>
                    {app.jobTitle}
                  </Link>
                </td>
                <td>
                  <span className="job-type-tag">{app.jobType}</span>
                </td>
                <td>{formatDate(app.applicationDate)}</td>
                <td>
                  {onStatusChange && !compact ? (
                    <select
                      className="inline-status-select"
                      aria-label={`Change status for ${app.companyName} ${app.jobTitle}`}
                      value={app.status}
                      disabled={updatingId === app._id}
                      onChange={(e) => onStatusChange(app._id, e.target.value)}
                      style={{
                        color: palette.text,
                        backgroundColor: palette.bg,
                        borderColor: palette.border,
                      }}
                    >
                      {APPLICATION_STATUSES.map((status) => (
                        <option key={status} value={status}>
                          {status}
                        </option>
                      ))}
                    </select>
                  ) : (
                    <StatusBadge status={app.status} />
                  )}
                </td>
                <td>
                  <div className="row-actions">
                    {safeUrl && !compact ? (
                      <a
                        href={safeUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-icon"
                        title="Open job posting"
                        aria-label={`Open job posting for ${app.companyName}`}
                      >
                        <ExternalLink size={16} />
                      </a>
                    ) : null}
                    <Link
                      to={`/applications/${app._id}`}
                      className="btn-icon"
                      title="View details"
                      aria-label={`View details for ${app.companyName} ${app.jobTitle}`}
                    >
                      <Eye size={16} />
                    </Link>
                    {!compact ? (
                      <>
                        <Link
                          to={`/applications/${app._id}/edit`}
                          className="btn-icon"
                          title="Edit application"
                          aria-label={`Edit ${app.companyName} ${app.jobTitle}`}
                        >
                          <Pencil size={16} />
                        </Link>
                        {onDelete ? (
                          <button
                            type="button"
                            className="btn-icon danger"
                            title="Delete application"
                            aria-label={`Delete ${app.companyName} ${app.jobTitle}`}
                            onClick={() => onDelete(app)}
                          >
                            <Trash2 size={16} />
                          </button>
                        ) : null}
                      </>
                    ) : null}
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
