/**
 * AlertBanner Component
 * Displays a single alert with type-based styling and resolve button.
 *
 * Props:
 *  - alert: Alert object from API
 *  - onResolve: callback when alert is resolved
 */
const AlertBanner = ({ alert, onResolve }) => {
  const isWarning = alert.type === 'warning';
  const isCritical = alert.type === 'critical';

  const icon = isCritical ? '🚨' : '⚠️';
  const badgeClass = isCritical ? 'badge-critical' : 'badge-warning';

  const formatTime = (dateStr) => {
    const date = new Date(dateStr);
    return date.toLocaleString('en-IN', {
      hour: '2-digit',
      minute: '2-digit',
      day: '2-digit',
      month: 'short',
    });
  };

  return (
    <div
      className={`alert-item glass-card animate-in ${alert.resolved ? '' : ''}`}
      id={`alert-${alert._id}`}
      style={{
        borderLeft: `3px solid ${isCritical ? 'var(--status-danger)' : 'var(--status-warning)'}`,
        opacity: alert.resolved ? 0.5 : 1,
      }}
    >
      <div className="alert-icon">{icon}</div>

      <div className="alert-content">
        <div className="alert-text">{alert.message}</div>
        <div className="alert-timestamp">
          <span className={`badge ${badgeClass}`} style={{ marginRight: '8px' }}>
            {alert.type}
          </span>
          {alert.parentId?.name && <span>👤 {alert.parentId.name} · </span>}
          {formatTime(alert.createdAt)}
        </div>
      </div>

      <div className="alert-actions">
        {!alert.resolved && onResolve && (
          <button
            className="btn btn-outline btn-sm"
            onClick={() => onResolve(alert._id)}
            id={`btn-resolve-${alert._id}`}
          >
            ✓ Resolve
          </button>
        )}
        {alert.resolved && (
          <span className="badge badge-completed">Resolved</span>
        )}
      </div>
    </div>
  );
};

export default AlertBanner;
