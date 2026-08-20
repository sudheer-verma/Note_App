import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import api, { getApiErrorMessage } from '../api/api';
import Loading from '../components/Loading';

const formatDate = (dateValue) => {
  if (!dateValue) return 'Not available';

  const date = new Date(dateValue);
  if (Number.isNaN(date.getTime())) return 'Not available';

  return date.toLocaleString([], {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  });
};

export default function NoteDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [note, setNote] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchNote = async () => {
    try {
      setLoading(true);
      setError('');
      const response = await api.get(`/notes/${id}`);
      setNote(response.data.note);
    } catch (err) {
      setError(getApiErrorMessage(err) || 'Unable to load note details.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (id) fetchNote();
  }, [id]);

  const handleDelete = async () => {
    const confirmed = window.confirm('Are you sure you want to delete this note?');
    if (!confirmed) return;

    try {
      await api.delete(`/notes/${id}`);
      navigate('/');
    } catch (err) {
      setError(getApiErrorMessage(err) || 'Unable to delete note.');
    }
  };

  const handleTogglePin = async () => {
    if (!note) return;

    try {
      const response = await api.patch(`/notes/${note._id}/pin`);
      setNote(response.data.note);
    } catch (err) {
      setError(getApiErrorMessage(err) || 'Unable to update pin status.');
    }
  };

  if (loading) {
    return (
      <main className="page-shell narrow-page">
        <Loading message="Loading note details..." />
      </main>
    );
  }

  if (error) {
    return (
      <main className="page-shell narrow-page">
        <div className="message error-message">{error}</div>
        <button className="primary-btn" type="button" onClick={() => navigate('/')}>
          Go home
        </button>
      </main>
    );
  }

  if (!note) {
    return (
      <main className="page-shell narrow-page">
        <div className="empty-state">
          <p>Note not found.</p>
        </div>
      </main>
    );
  }

  return (
    <main className="page-shell narrow-page">
      <div className="page-header compact-header">
        <div>
          <p className="eyebrow">Note</p>
          <h1>{note.title}</h1>
        </div>
        <button className="secondary-btn" type="button" onClick={() => navigate('/')}>
          Back
        </button>
      </div>

      <article className="note-details-card">
        <div className="detail-header-row">
          <span className={`status-pill ${note.isPinned ? 'pinned' : 'unpinned'}`}>
            {note.isPinned ? 'Pinned' : 'Unpinned'}
          </span>
          <div className="detail-actions">
            <button className="secondary-btn" type="button" onClick={() => navigate(`/notes/${id}/edit`)}>
              Edit
            </button>
            <button className="secondary-btn" type="button" onClick={handleTogglePin}>
              {note.isPinned ? 'Unpin' : 'Pin'}
            </button>
            <button className="danger-btn" type="button" onClick={handleDelete}>
              Delete
            </button>
          </div>
        </div>

        <div className="note-content-body">
          <p>{note.content}</p>
        </div>

        <div className="note-meta-grid">
          <div>
            <span className="meta-label">Created</span>
            <strong>{formatDate(note.createdAt)}</strong>
          </div>
          <div>
            <span className="meta-label">Updated</span>
            <strong>{formatDate(note.updatedAt)}</strong>
          </div>
        </div>
      </article>
    </main>
  );
}
