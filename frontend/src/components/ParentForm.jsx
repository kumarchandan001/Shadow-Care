import { useState } from 'react';
import api from '../services/api';

/**
 * ParentForm Component
 * Form to add a new parent with name and age fields.
 *
 * Props:
 *  - onParentAdded: callback after successful creation
 */
const ParentForm = ({ onParentAdded }) => {
  const [name, setName] = useState('');
  const [age, setAge] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!name.trim() || !age) {
      setError('Please fill in all fields.');
      return;
    }

    setLoading(true);
    try {
      await api.post('/parents', { name: name.trim(), age: Number(age) });
      setName('');
      setAge('');
      if (onParentAdded) onParentAdded();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to add parent.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="glass-card animate-in" id="parent-form">
      <h3 style={{ fontSize: 'var(--font-size-xl)', fontWeight: 700, marginBottom: 'var(--space-lg)' }}>
        ➕ Add a Parent
      </h3>

      {error && (
        <div className="alert-message alert-message-error">⚠️ {error}</div>
      )}

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label className="form-label" htmlFor="parent-name">Parent's Name</label>
          <input
            type="text"
            id="parent-name"
            className="form-input"
            placeholder="e.g. Rajesh Kumar"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label className="form-label" htmlFor="parent-age">Age</label>
          <input
            type="number"
            id="parent-age"
            className="form-input"
            placeholder="e.g. 68"
            value={age}
            onChange={(e) => setAge(e.target.value)}
            min="1"
            max="120"
          />
        </div>

        <button
          type="submit"
          className="btn btn-primary btn-block"
          disabled={loading}
          id="btn-add-parent"
        >
          {loading ? 'Adding...' : '👴 Add Parent'}
        </button>
      </form>
    </div>
  );
};

export default ParentForm;
