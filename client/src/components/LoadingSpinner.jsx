export default function LoadingSpinner({ label = 'Loading...', small = false }) {
  if (small) {
    return <span className="spinner sm" role="status" aria-label={label} />;
  }

  return (
    <div className="loading-state" role="status" aria-live="polite">
      <div className="spinner" />
      <span>{label}</span>
    </div>
  );
}
