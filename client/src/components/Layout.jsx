import { useEffect, useState } from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import Navbar from './Navbar';
import ToastContainer from './ToastContainer';
import { checkHealth } from '../services/applicationService';

export default function Layout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [apiStatus, setApiStatus] = useState('checking');

  useEffect(() => {
    let active = true;

    async function verifyHealth() {
      try {
        const res = await checkHealth();
        if (!active) return;
        setApiStatus(res.database === 'connected' ? 'connected' : 'offline');
      } catch {
        if (!active) return;
        setApiStatus('offline');
      }
    }

    verifyHealth();
    return () => {
      active = false;
    };
  }, []);

  return (
    <div className="app-shell">
      <Sidebar
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        apiStatus={apiStatus}
      />
      <div className="main-area">
        <Navbar onOpenMenu={() => setSidebarOpen(true)} />
        <main className="page-content">
          <Outlet />
        </main>
      </div>
      <ToastContainer />
    </div>
  );
}
