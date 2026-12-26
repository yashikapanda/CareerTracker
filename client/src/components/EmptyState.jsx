import { Briefcase } from 'lucide-react';

export default function EmptyState({
  icon: Icon = Briefcase,
  title = 'No applications found',
  description = 'Start tracking your job search by adding your first application.',
  action = null,
}) {
  return (
    <div className="empty-state">
      <div className="empty-icon" aria-hidden="true">
        <Icon size={24} />
      </div>
      <h3 className="empty-title">{title}</h3>
      <p className="empty-description">{description}</p>
      {action ? <div className="empty-action">{action}</div> : null}
    </div>
  );
}
