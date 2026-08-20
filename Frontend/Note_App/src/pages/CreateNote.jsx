import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api, { getApiErrorMessage } from '../api/api';
import Loading from '../components/Loading';

export default function CreateNote() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ title: '', content: '' });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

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
      setSuccess('');
      return;
    }

    try {
      setSubmitting(true);
      setError('');
      setSuccess('');

      await api.post('/notes', { title, content });
      setSuccess('Note created successfully.');
      navigate('/', { state: { successMessage: 'Note created successfully.' } });
    } catch (err) {
      setError(getApiErrorMessage(err) || 'Unable to create note.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="page-shell narrow-page">
      <div className="page-header compact-header">
        <div>
          <p className="eyebrow">Create</p>
          <h1>New note</h1>
        </div>
        <button className="secondary-btn" type="button" onClick={() => navigate('/')}>
          Cancel
        </button>
      </div>

      <form className="note-form" onSubmit={handleSubmit}>
        {error && <div className="message error-message">{error}</div>}
        {success && <div className="message success-message">{success}</div>}

        <label>
          <span>Title</span>
          <input
            type="text"
            name="title"
            value={form.title}
            onChange={handleChange}
            placeholder="Note title"
            disabled={submitting}
          />
        </label>

        <label>
          <span>Content</span>
          <textarea
            name="content"
            value={form.content}
            onChange={handleChange}
            placeholder="Write something meaningful..."
            rows="10"
            disabled={submitting}
          />
        </label>

        <div className="form-actions">
          <button className="secondary-btn" type="button" onClick={() => navigate('/')} disabled={submitting}>
            Cancel
          </button>
          <button className="primary-btn" type="submit" disabled={submitting}>
            {submitting ? 'Creating...' : 'Create Note'}
          </button>
        </div>

        {submitting && <Loading message="Creating your note..." />}
      </form>
    </main>
  );
}
