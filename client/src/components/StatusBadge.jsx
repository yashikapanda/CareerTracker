import { STATUS_COLORS } from '../utils/constants';

export default function StatusBadge({ status }) {
  const palette = STATUS_COLORS[status] || STATUS_COLORS.Applied;

  return (
    <span
      className="status-badge"
      style={{
        color: palette.text,
        backgroundColor: palette.bg,
        borderColor: palette.border,
      }}
    >
      <span
        className="status-badge-dot"
        style={{ backgroundColor: palette.chart }}
        aria-hidden="true"
      />
      {status}
    </span>
  );
}
