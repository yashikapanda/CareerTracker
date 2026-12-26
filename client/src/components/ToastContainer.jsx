import { CheckCircle2, Info, X, XCircle } from 'lucide-react';
import { useToast } from '../context/ToastContext';

export default function ToastContainer() {
  const { toasts, dismissToast } = useToast();

  if (toasts.length === 0) return null;

  const getIcon = (type) => {
    if (type === 'error') {
      return <XCircle size={18} color="#dc2626" style={{ flexShrink: 0 }} />;
    }
    if (type === 'info') {
      return <Info size={18} color="#4f46e5" style={{ flexShrink: 0 }} />;
    }
    return <CheckCircle2 size={18} color="#059669" style={{ flexShrink: 0 }} />;
  };

  return (
    <div className="toast-container" aria-live="polite" aria-atomic="true">
      {toasts.map((toast) => (
        <div key={toast.id} className={`toast ${toast.type}`} role="status">
          {getIcon(toast.type)}
          <span className="toast-message">{toast.message}</span>
          <button
            type="button"
            className="toast-close"
            onClick={() => dismissToast(toast.id)}
            aria-label="Dismiss notification"
          >
            <X size={15} />
          </button>
        </div>
      ))}
    </div>
  );
}
