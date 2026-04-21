import { useState, useEffect, useCallback } from 'react';
import api from '../services/api';
import ParentForm from '../components/ParentForm';

/**
 * Parents Page
 * Manage parent profiles — add new parents and view existing ones.
 */
const Parents = () => {
  const [parents, setParents] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchParents = useCallback(async () => {
    try {
      const res = await api.get('/parents');
      setParents(res.data);
    } catch (err) {
      console.error('Fetch parents error:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchParents();
  }, [fetchParents]);

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to remove this parent?')) return;
    try {
      await api.delete(`/parents/${id}`);
      fetchParents();
    } catch (err) {
      console.error('Delete error:', err);
      alert('Failed to remove parent.');
    }
  };

  return (
    <div className="page">
      <div className="container">
        {/* Header */}
        <div className="page-header animate-in">
          <h1 className="page-title">👴 Parents</h1>
          <p className="page-subtitle">Manage the parents you're caring for</p>
        </div>

        <div className="grid-2">
          {/* Form */}
          <ParentForm onParentAdded={fetchParents} />

          {/* Parent List */}
          <div>
            <h3 style={{
              fontSize: 'var(--font-size-xl)',
              fontWeight: 700,
              marginBottom: 'var(--space-lg)',
            }}>
              Your Parents ({parents.length})
            </h3>

            {loading ? (
              <div className="loading-page">
                <div className="spinner"></div>
              </div>
            ) : parents.length > 0 ? (
              <div className="stagger">
                {parents.map((parent) => (
                  <div
                    key={parent._id}
                    className="glass-card animate-in"
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      marginBottom: 'var(--space-md)',
                      padding: 'var(--space-lg)',
                    }}
                    id={`parent-${parent._id}`}
                  >
                    <div>
                      <div style={{
                        fontSize: 'var(--font-size-xl)',
                        fontWeight: 700,
                        marginBottom: '4px',
                      }}>
                        👤 {parent.name}
                      </div>
                      <div style={{
                        fontSize: 'var(--font-size-base)',
                        color: 'var(--text-secondary)',
                      }}>
                        Age: {parent.age} years
                      </div>
                    </div>

                    <button
                      className="btn btn-outline btn-sm"
                      onClick={() => handleDelete(parent._id)}
                      id={`btn-delete-parent-${parent._id}`}
                      style={{ color: 'var(--status-danger)' }}
                    >
                      🗑️ Remove
                    </button>
                  </div>
                ))}
              </div>
            ) : (
              <div className="glass-card empty-state animate-in">
                <div className="empty-state-icon">👴</div>
                <p>No parents added yet. Use the form to add one.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Parents;
