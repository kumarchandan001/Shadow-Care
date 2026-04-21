import { useState, useEffect, useCallback } from 'react';
import api from '../services/api';
import ScheduleForm from '../components/ScheduleForm';
import TaskCard from '../components/TaskCard';

/**
 * Schedules Page
 * Create and view today's care schedules.
 * Includes interactive task cards with ✔️/❌ response buttons.
 */
const Schedules = () => {
  const [schedules, setSchedules] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchSchedules = useCallback(async () => {
    try {
      const res = await api.get('/schedules');
      setSchedules(res.data);
    } catch (err) {
      console.error('Fetch schedules error:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchSchedules();
  }, [fetchSchedules]);

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this schedule?')) return;
    try {
      await api.delete(`/schedules/${id}`);
      fetchSchedules();
    } catch (err) {
      console.error('Delete schedule error:', err);
      alert('Failed to delete schedule.');
    }
  };

  return (
    <div className="page">
      <div className="container">
        {/* Header */}
        <div className="page-header animate-in">
          <h1 className="page-title">📋 Daily Schedules</h1>
          <p className="page-subtitle">
            Create care tasks and respond to reminders —{' '}
            {new Date().toLocaleDateString('en-IN', {
              weekday: 'long',
              day: 'numeric',
              month: 'long',
            })}
          </p>
        </div>

        <div className="grid-2">
          {/* Form */}
          <ScheduleForm onScheduleAdded={fetchSchedules} />

          {/* Schedule List */}
          <div>
            <h3 style={{
              fontSize: 'var(--font-size-xl)',
              fontWeight: 700,
              marginBottom: 'var(--space-lg)',
            }}>
              Today's Schedules ({schedules.length})
            </h3>

            {loading ? (
              <div className="loading-page">
                <div className="spinner"></div>
              </div>
            ) : schedules.length > 0 ? (
              <div className="stagger">
                {schedules.map((task) => (
                  <div key={task._id} style={{ position: 'relative' }}>
                    <TaskCard task={task} onResponseSubmitted={fetchSchedules} />
                    {task.status === 'pending' && (
                      <button
                        className="btn btn-outline btn-sm"
                        onClick={() => handleDelete(task._id)}
                        style={{
                          position: 'absolute',
                          top: '12px',
                          right: '12px',
                          padding: '4px 10px',
                          minHeight: '32px',
                          fontSize: 'var(--font-size-xs)',
                          color: 'var(--text-muted)',
                        }}
                      >
                        🗑️
                      </button>
                    )}
                  </div>
                ))}
              </div>
            ) : (
              <div className="glass-card empty-state animate-in">
                <div className="empty-state-icon">📋</div>
                <p>No schedules for today. Create one using the form!</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Schedules;
