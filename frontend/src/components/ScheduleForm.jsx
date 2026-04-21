import { useState, useEffect } from 'react';
import api from '../services/api';

/**
 * ScheduleForm Component
 * Form to create a new care schedule (medicine/meal) for a parent.
 *
 * Props:
 *  - onScheduleAdded: callback after successful creation
 */
const ScheduleForm = ({ onScheduleAdded }) => {
  const [parents, setParents] = useState([]);
  const [parentId, setParentId] = useState('');
  const [taskType, setTaskType] = useState('medicine');
  const [taskName, setTaskName] = useState('');
  const [scheduledTime, setScheduledTime] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  // Fetch parents for dropdown
  useEffect(() => {
    const fetchParents = async () => {
      try {
        const res = await api.get('/parents');
        setParents(res.data);
        if (res.data.length > 0) setParentId(res.data[0]._id);
      } catch (err) {
        console.error('Failed to load parents:', err);
      }
    };
    fetchParents();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!parentId || !taskName.trim() || !scheduledTime) {
      setError('Please fill in all fields.');
      return;
    }

    setLoading(true);
    try {
      await api.post('/schedules', {
        parentId,
        taskType,
        taskName: taskName.trim(),
        scheduledTime,
      });
      setTaskName('');
      setScheduledTime('');
      if (onScheduleAdded) onScheduleAdded();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create schedule.');
    } finally {
      setLoading(false);
    }
  };

  if (parents.length === 0) {
    return (
      <div className="glass-card animate-in" id="schedule-form">
        <h3 style={{ fontSize: 'var(--font-size-xl)', fontWeight: 700, marginBottom: 'var(--space-md)' }}>
          📋 Create Schedule
        </h3>
        <div className="empty-state">
          <div className="empty-state-icon">👴</div>
          <p>Please add a parent first before creating schedules.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="glass-card animate-in" id="schedule-form">
      <h3 style={{ fontSize: 'var(--font-size-xl)', fontWeight: 700, marginBottom: 'var(--space-lg)' }}>
        📋 Create Schedule
      </h3>

      {error && (
        <div className="alert-message alert-message-error">⚠️ {error}</div>
      )}

      <form onSubmit={handleSubmit}>
        {/* Parent selection */}
        <div className="form-group">
          <label className="form-label" htmlFor="schedule-parent">Select Parent</label>
          <select
            id="schedule-parent"
            className="form-select"
            value={parentId}
            onChange={(e) => setParentId(e.target.value)}
          >
            {parents.map((p) => (
              <option key={p._id} value={p._id}>
                {p.name} (Age: {p.age})
              </option>
            ))}
          </select>
        </div>

        {/* Task type */}
        <div className="form-group">
          <label className="form-label" htmlFor="schedule-type">Task Type</label>
          <select
            id="schedule-type"
            className="form-select"
            value={taskType}
            onChange={(e) => setTaskType(e.target.value)}
          >
            <option value="medicine">💊 Medicine</option>
            <option value="meal">🍽️ Meal</option>
          </select>
        </div>

        {/* Task name */}
        <div className="form-group">
          <label className="form-label" htmlFor="schedule-name">Task Name</label>
          <input
            type="text"
            id="schedule-name"
            className="form-input"
            placeholder="e.g. Blood Pressure Medicine"
            value={taskName}
            onChange={(e) => setTaskName(e.target.value)}
          />
        </div>

        {/* Scheduled time */}
        <div className="form-group">
          <label className="form-label" htmlFor="schedule-time">Scheduled Time</label>
          <input
            type="time"
            id="schedule-time"
            className="form-input"
            value={scheduledTime}
            onChange={(e) => setScheduledTime(e.target.value)}
          />
        </div>

        <button
          type="submit"
          className="btn btn-primary btn-block"
          disabled={loading}
          id="btn-add-schedule"
        >
          {loading ? 'Creating...' : '⏰ Create Schedule'}
        </button>
      </form>
    </div>
  );
};

export default ScheduleForm;
