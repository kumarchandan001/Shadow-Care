import { useState, useEffect, useCallback } from 'react';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';
import TaskCard from '../components/TaskCard';
import AlertBanner from '../components/AlertBanner';
import FutureScope from '../components/FutureScope';

/**
 * Dashboard Page
 * Main overview showing task status counts, today's tasks,
 * recent alerts, activity log, and future scope card.
 * Auto-refreshes every 30 seconds.
 */
const Dashboard = () => {
  const { user } = useAuth();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  // Fetch dashboard data
  const fetchDashboard = useCallback(async () => {
    try {
      const res = await api.get('/dashboard');
      setData(res.data);
    } catch (err) {
      console.error('Dashboard fetch error:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  // Initial load + auto-refresh every 30s
  useEffect(() => {
    fetchDashboard();
    const interval = setInterval(fetchDashboard, 30000);
    return () => clearInterval(interval);
  }, [fetchDashboard]);

  // Format timestamp for activity log
  const formatTime = (dateStr) => {
    const date = new Date(dateStr);
    return date.toLocaleString('en-IN', {
      hour: '2-digit',
      minute: '2-digit',
      day: '2-digit',
      month: 'short',
    });
  };

  if (loading) {
    return (
      <div className="page">
        <div className="container loading-page">
          <div className="spinner"></div>
          <p>Loading dashboard...</p>
        </div>
      </div>
    );
  }

  const { statusCounts, schedules, alerts, activityLog, today } = data || {};

  return (
    <div className="page">
      <div className="container">
        {/* Header */}
        <div className="page-header animate-in">
          <h1 className="page-title">Welcome, {user?.name} 👋</h1>
          <p className="page-subtitle">
            Today's Care Overview — {new Date(today).toLocaleDateString('en-IN', {
              weekday: 'long',
              day: 'numeric',
              month: 'long',
              year: 'numeric',
            })}
          </p>
        </div>

        {/* Status Cards */}
        <div className="grid-3 stagger" style={{ marginBottom: 'var(--space-2xl)' }}>
          <div className="glass-card stat-card animate-in">
            <div className="stat-number" style={{ color: 'var(--status-success)' }}>
              {statusCounts?.completed || 0}
            </div>
            <div className="stat-label">Completed</div>
          </div>
          <div className="glass-card stat-card animate-in">
            <div className="stat-number" style={{ color: 'var(--status-pending)' }}>
              {statusCounts?.pending || 0}
            </div>
            <div className="stat-label">Pending</div>
          </div>
          <div className="glass-card stat-card animate-in">
            <div className="stat-number" style={{ color: 'var(--status-danger)' }}>
              {statusCounts?.missed || 0}
            </div>
            <div className="stat-label">Missed</div>
          </div>
        </div>

        {/* Today's Tasks */}
        <div style={{ marginBottom: 'var(--space-2xl)' }}>
          <h2 style={{
            fontSize: 'var(--font-size-2xl)',
            fontWeight: 700,
            marginBottom: 'var(--space-lg)',
          }}>
            📋 Today's Tasks
          </h2>

          {schedules && schedules.length > 0 ? (
            <div className="stagger">
              {schedules.map((task) => (
                <TaskCard
                  key={task._id}
                  task={task}
                  onResponseSubmitted={fetchDashboard}
                />
              ))}
            </div>
          ) : (
            <div className="glass-card empty-state animate-in">
              <div className="empty-state-icon">📋</div>
              <p>No tasks scheduled for today. Go to Schedules to add some!</p>
            </div>
          )}
        </div>

        {/* Two column layout: Alerts + Activity Log */}
        <div className="grid-2" style={{ marginBottom: 'var(--space-2xl)' }}>
          {/* Recent Alerts */}
          <div>
            <h2 style={{
              fontSize: 'var(--font-size-2xl)',
              fontWeight: 700,
              marginBottom: 'var(--space-lg)',
            }}>
              🔔 Recent Alerts
            </h2>

            {alerts && alerts.length > 0 ? (
              <div className="stagger">
                {alerts.slice(0, 5).map((alert) => (
                  <AlertBanner key={alert._id} alert={alert} />
                ))}
              </div>
            ) : (
              <div className="glass-card empty-state animate-in">
                <div className="empty-state-icon">✅</div>
                <p>No alerts — everything looks good!</p>
              </div>
            )}
          </div>

          {/* Activity Log */}
          <div>
            <h2 style={{
              fontSize: 'var(--font-size-2xl)',
              fontWeight: 700,
              marginBottom: 'var(--space-lg)',
            }}>
              📜 Activity Log
            </h2>

            <div className="glass-card animate-in">
              {activityLog && activityLog.length > 0 ? (
                activityLog.map((log) => (
                  <div className="log-item" key={log._id}>
                    <span className="log-icon">
                      {log.response === 'taken' ? '✅' : '❌'}
                    </span>
                    <span className="log-text">
                      <strong>{log.scheduleId?.taskName || 'Task'}</strong>
                      {' — '}
                      {log.response === 'taken' ? 'Completed' : 'Not taken'}
                      {log.scheduleId?.parentId?.name && (
                        <span style={{ color: 'var(--text-muted)' }}>
                          {' '}(for {log.scheduleId.parentId.name})
                        </span>
                      )}
                    </span>
                    <span className="log-time">{formatTime(log.respondedAt)}</span>
                  </div>
                ))
              ) : (
                <div className="empty-state">
                  <p>No activity yet today.</p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Future Scope */}
        <FutureScope />
      </div>
    </div>
  );
};

export default Dashboard;
