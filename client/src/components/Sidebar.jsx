import { Link, NavLink } from 'react-router-dom';
import {
  Briefcase,
  LayoutDashboard,
  PlusCircle,
  X,
  Compass,
} from 'lucide-react';

const navItems = [
  { to: '/', label: 'Dashboard', icon: LayoutDashboard, end: true },
  { to: '/applications', label: 'Applications', icon: Briefcase, end: true },
  { to: '/applications/new', label: 'Add Application', icon: PlusCircle, end: true },
];

export default function Sidebar({ isOpen, onClose, apiStatus }) {
  const statusText =
    apiStatus === 'connected'
      ? 'MongoDB Connected'
      : apiStatus === 'checking'
        ? 'Checking API...'
        : 'API / DB Offline';

  const dotClass =
    apiStatus === 'connected'
      ? 'online'
      : apiStatus === 'checking'
        ? 'checking'
        : 'offline';

  return (
    <>
      {isOpen ? (
        <div
          className="sidebar-backdrop"
          onClick={onClose}
          aria-hidden="true"
        />
      ) : null}

      <aside className={`sidebar ${isOpen ? 'open' : ''}`} aria-label="Primary navigation">
        <div className="sidebar-brand">
          <Link to="/" className="brand-link" onClick={onClose}>
            <div className="brand-logo" aria-hidden="true">
              <Compass size={20} strokeWidth={2.2} />
            </div>
            <div className="brand-text">
              <span className="brand-name">CareerTrack</span>
              <span className="brand-tag">Job Tracker</span>
            </div>
          </Link>
          <button
            type="button"
            className="btn-icon sidebar-close-btn"
            onClick={onClose}
            aria-label="Close navigation menu"
          >
            <X size={18} />
          </button>
        </div>

        <div className="sidebar-section-label">Workspace</div>
        <nav className="sidebar-nav">
          {navItems.map(({ to, label, icon: Icon, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              onClick={onClose}
              className={({ isActive }) =>
                `nav-item ${isActive ? 'active' : ''}`
              }
            >
              <Icon size={18} />
              <span>{label}</span>
            </NavLink>
          ))}
        </nav>

        <div className="sidebar-footer">
          <div className="api-status-pill" title="Live backend & MongoDB status">
            <span className={`status-dot ${dotClass}`} aria-hidden="true" />
            <span>{statusText}</span>
          </div>
        </div>
      </aside>
    </>
  );
}
