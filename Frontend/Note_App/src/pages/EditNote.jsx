import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import api, { getApiErrorMessage } from '../api/api';
import Loading from '../components/Loading';

export default function EditNote() {
  const navigate = useNavigate();
  const { id } = useParams();
  const [form, setForm] = useState({ title: '', content: '' });
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchNote = async () => {
      try {
        setLoading(true);
        setError('');
        const response = await api.get(`/notes/${id}`);
        const note = response.data.note;
        setForm({ title: note.title || '', content: note.content || '' });
      } catch (err) {
        setError(getApiErrorMessage(err) || 'Unable to load note.');
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchNote();
    }
  }, [id]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    const title = form.title.trim();
    const content = form.content.trim();

    if (!title || !content) {
      setError('Title and content are required.');
      return;
    }

    try {
      setSubmitting(true);
      setError('');
      await api.put(`/notes/${id}`, { title, content });
      navigate(`/notes/${id}`);
    } catch (err) {
      setError(getApiErrorMessage(err) || 'Unable to update note.');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <main className="page-shell narrow-page">
        <Loading message="Loading note..." />
      </main>
    );
  }

  return (
    <main className="page-shell narrow-page">
      <div className="page-header compact-header">
        <div>
          <p className="eyebrow">Edit</p>
          <h1>Update note</h1>
        </div>
        <button className="secondary-btn" type="button" onClick={() => navigate(`/notes/${id}`)}>
          Back
        </button>
      </div>

      <form className="note-form" onSubmit={handleSubmit}>
        {error && <div className="message error-message">{error}</div>}

        <label>
          <span>Title</span>
          <input
            type="text"
            name="title"
            value={form.title}
            onChange={handleChange}
            disabled={submitting}
          />
        </label>

        <label>
          <span>Content</span>
          <textarea
            name="content"
            value={form.content}
            onChange={handleChange}
            rows="10"
            disabled={submitting}
          />
        </label>

        <div className="form-actions">
          <button className="secondary-btn" type="button" onClick={() => navigate(`/notes/${id}`)} disabled={submitting}>
            Cancel
          </button>
          <button className="primary-btn" type="submit" disabled={submitting}>
            {submitting ? 'Saving...' : 'Save changes'}
          </button>
        </div>
      </form>
    </main>
  );
}
