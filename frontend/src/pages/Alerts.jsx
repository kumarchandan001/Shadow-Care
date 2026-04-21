import { useState, useEffect, useCallback } from 'react';
import api from '../services/api';
import AlertBanner from '../components/AlertBanner';

/**
 * Alerts Page
 * Displays all alerts with filtering by type and resolved status.
 */
const Alerts = () => {
  const [alerts, setAlerts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all'); // 'all', 'warning', 'critical', 'resolved'

  const fetchAlerts = useCallback(async () => {
    try {
      const params = {};
      if (filter === 'warning' || filter === 'critical') {
        params.type = filter;
        params.resolved = 'false';
      } else if (filter === 'resolved') {
        params.resolved = 'true';
      }

      const res = await api.get('/alerts', { params });
      setAlerts(res.data);
    } catch (err) {
      console.error('Fetch alerts error:', err);
    } finally {
      setLoading(false);
    }
  }, [filter]);

  useEffect(() => {
    setLoading(true);
    fetchAlerts();
  }, [fetchAlerts]);

  const handleResolve = async (alertId) => {
    try {
      await api.patch(`/alerts/${alertId}/resolve`);
      fetchAlerts();
    } catch (err) {
      console.error('Resolve alert error:', err);
      alert('Failed to resolve alert.');
    }
  };

  // Count active alerts by type
  const warningCount = alerts.filter((a) => a.type === 'warning' && !a.resolved).length;
  const criticalCount = alerts.filter((a) => a.type === 'critical' && !a.resolved).length;

  return (
    <div className="page">
      <div className="container">
        {/* Header */}
        <div className="page-header animate-in">
          <h1 className="page-title">🔔 Alerts & Notifications</h1>
          <p className="page-subtitle">
            Track warnings and critical alerts from the care system
          </p>
        </div>

        {/* Summary cards */}
        <div className="grid-3 stagger" style={{ marginBottom: 'var(--space-2xl)' }}>
          <div className="glass-card stat-card animate-in">
            <div className="stat-number" style={{ color: 'var(--status-warning)' }}>
              {warningCount}
            </div>
            <div className="stat-label">Warnings</div>
          </div>
          <div className="glass-card stat-card animate-in">
            <div className="stat-number" style={{ color: 'var(--status-danger)' }}>
              {criticalCount}
            </div>
            <div className="stat-label">Critical</div>
          </div>
          <div className="glass-card stat-card animate-in">
            <div className="stat-number" style={{ color: 'var(--text-secondary)' }}>
              {alerts.length}
            </div>
            <div className="stat-label">Total</div>
          </div>
        </div>

        {/* Filter buttons */}
        <div style={{
          display: 'flex',
          gap: 'var(--space-sm)',
          marginBottom: 'var(--space-xl)',
          flexWrap: 'wrap',
        }}>
          {[
            { key: 'all', label: '📋 All' },
            { key: 'warning', label: '⚠️ Warnings' },
            { key: 'critical', label: '🚨 Critical' },
            { key: 'resolved', label: '✅ Resolved' },
          ].map((f) => (
            <button
              key={f.key}
              className={`btn ${filter === f.key ? 'btn-primary' : 'btn-outline'} btn-sm`}
              onClick={() => setFilter(f.key)}
              id={`filter-${f.key}`}
            >
              {f.label}
            </button>
          ))}
        </div>

        {/* Alert List */}
        {loading ? (
          <div className="loading-page">
            <div className="spinner"></div>
            <p>Loading alerts...</p>
          </div>
        ) : alerts.length > 0 ? (
          <div className="stagger">
            {alerts.map((alert) => (
              <AlertBanner
                key={alert._id}
                alert={alert}
                onResolve={handleResolve}
              />
            ))}
          </div>
        ) : (
          <div className="glass-card empty-state animate-in">
            <div className="empty-state-icon">✅</div>
            <p>
              {filter === 'all'
                ? "No alerts yet. You're doing great!"
                : `No ${filter} alerts found.`}
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Alerts;
