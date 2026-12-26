import { Link, useLocation } from 'react-router-dom';
import { Menu, Plus } from 'lucide-react';

function getPageTitle(pathname) {
  if (pathname === '/') return 'Dashboard Overview';
  if (pathname === '/applications') return 'Job Applications';
  if (pathname === '/applications/new') return 'Add Application';
  if (pathname.endsWith('/edit')) return 'Edit Application';
  if (pathname.startsWith('/applications/')) return 'Application Details';
  return 'CareerTrack';
}

export default function Navbar({ onOpenMenu }) {
  const { pathname } = useLocation();
  const title = getPageTitle(pathname);
  const showAddButton = pathname !== '/applications/new';

  return (
    <header className="navbar">
      <div className="navbar-left">
        <button
          type="button"
          className="btn-icon mobile-menu-btn"
          onClick={onOpenMenu}
          aria-label="Open navigation menu"
        >
          <Menu size={20} />
        </button>
        <div className="navbar-title-group">
          <span className="navbar-breadcrumb">CareerTrack</span>
          <span className="navbar-title">{title}</span>
        </div>
      </div>

      <div className="navbar-right">
        {showAddButton ? (
          <Link to="/applications/new" className="btn btn-primary btn-sm">
            <Plus size={16} />
            <span className="navbar-add-label">Add Application</span>
          </Link>
        ) : null}
      </div>
    </header>
  );
}
