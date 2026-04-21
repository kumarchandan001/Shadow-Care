import api from '../services/api';
import { useState } from 'react';

/**
 * TaskCard Component
 * Displays a single care task with status badge and action buttons.
 * Elder-friendly with large ✔️/❌ buttons.
 *
 * Props:
 *  - task: Schedule object from API
 *  - onResponseSubmitted: callback after response
 */
const TaskCard = ({ task, onResponseSubmitted }) => {
  const [submitting, setSubmitting] = useState(false);

  // Determine status badge
  const getStatusBadge = () => {
    switch (task.status) {
      case 'completed':
        return <span className="badge badge-completed">✔ Completed</span>;
      case 'missed':
        return <span className="badge badge-missed">✖ Missed</span>;
      default:
        return <span className="badge badge-pending">⏳ Pending</span>;
    }
  };

  // Get task type icon
  const getTypeIcon = () => {
    return task.taskType === 'medicine' ? '💊' : '🍽️';
  };

  // Handle response submission
  const handleResponse = async (responseType) => {
    setSubmitting(true);
    try {
      await api.post('/responses', {
        scheduleId: task._id,
        response: responseType,
      });
      if (onResponseSubmitted) onResponseSubmitted();
    } catch (error) {
      console.error('Response error:', error);
      alert('Failed to submit response. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const isPending = task.status === 'pending';
  const isReminded = task.reminderSentAt !== null;

  return (
    <div className="task-card glass-card animate-in" id={`task-${task._id}`}>
      <div className="task-info">
        <div className="task-name">
          {getTypeIcon()} {task.taskName}
        </div>
        <div className="task-meta">
          <span>⏰ {task.scheduledTime}</span>
          <span>👤 {task.parentId?.name || 'Unknown'}</span>
          {getStatusBadge()}
          {isPending && isReminded && (
            <span className="badge badge-warning">🔔 Reminded</span>
          )}
        </div>
      </div>

      {/* Action buttons — only show for pending tasks */}
      {isPending && (
        <div className="task-actions">
          <button
            className="btn btn-success"
            onClick={() => handleResponse('taken')}
            disabled={submitting}
            id={`btn-taken-${task._id}`}
          >
            {submitting ? '...' : '✔️ Taken'}
          </button>
          <button
            className="btn btn-danger"
            onClick={() => handleResponse('not_taken')}
            disabled={submitting}
            id={`btn-not-taken-${task._id}`}
          >
            {submitting ? '...' : '❌ Not Taken'}
          </button>
        </div>
      )}
    </div>
  );
};

export default TaskCard;
