import { useEffect, useMemo, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import api, { getApiErrorMessage } from '../api/api';
import Loading from '../components/Loading';
import Navbar from '../components/Navbar';
import NoteCard from '../components/NoteCard';
import SearchBar from '../components/SearchBar';

const debounceDelay = 400;

export default function Home() {
  const navigate = useNavigate();
  const location = useLocation();
  const [notes, setNotes] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searching, setSearching] = useState(false);
  const [successMessage, setSuccessMessage] = useState(location.state?.successMessage || '');

  useEffect(() => {
    if (location.state?.successMessage) {
      setSuccessMessage(location.state.successMessage);
      navigate(location.pathname, { replace: true, state: {} });
    }
  }, [location, navigate]);

  const fetchNotes = async (query = '') => {
    try {
      setLoading(true);
      setError('');

      const endpoint = query ? `/notes/search?query=${encodeURIComponent(query)}` : '/notes';
      const response = await api.get(endpoint);
      const items = (response.data.notes || []).sort(
        (a, b) => Number(b.isPinned) - Number(a.isPinned) || new Date(b.createdAt) - new Date(a.createdAt)
      );
      setNotes(items);
    } catch (err) {
      setError(getApiErrorMessage(err) || 'Unable to load notes.');
    } finally {
      setLoading(false);
      setSearching(false);
    }
  };

  useEffect(() => {
    if (!search.trim()) {
      fetchNotes();
      return;
    }

    setSearching(true);
    const timeoutId = setTimeout(() => {
      fetchNotes(search.trim());
    }, debounceDelay);

    return () => clearTimeout(timeoutId);
  }, [search]);

  const handleDelete = async (noteId) => {
    const confirmed = window.confirm('Are you sure you want to delete this note?');
    if (!confirmed) return;

    try {
      await api.delete(`/notes/${noteId}`);
      setNotes((prevNotes) => prevNotes.filter((note) => note._id !== noteId));
    } catch (err) {
      setError(getApiErrorMessage(err) || 'Unable to delete note.');
    }
  };

  const handleTogglePin = async (noteId, isPinned) => {
    try {
      const response = await api.patch(`/notes/${noteId}/pin`);
      const updatedNote = response.data.note;

      setNotes((prevNotes) =>
        prevNotes
          .map((note) => (note._id === noteId ? updatedNote : note))
          .sort((a, b) => Number(b.isPinned) - Number(a.isPinned) || new Date(b.createdAt) - new Date(a.createdAt))
      );
    } catch (err) {
      setError(getApiErrorMessage(err) || 'Unable to update pin status.');
    }
  };

  const pinnedNotes = useMemo(() => notes.filter((note) => note.isPinned), [notes]);
  const regularNotes = useMemo(() => notes.filter((note) => !note.isPinned), [notes]);

  return (
    <>
      <Navbar />

      <main className="page-shell">
        <div className="page-header">
          <div>
            <p className="eyebrow">Workspace</p>
            <h1>Your notes</h1>
          </div>
          <button className="primary-btn" onClick={() => navigate('/create')}>
            + New note
          </button>
        </div>

        <SearchBar value={search} onChange={setSearch} />

        {error && <div className="message error-message">{error}</div>}
        {successMessage && <div className="message success-message">{successMessage}</div>}

        {loading || searching ? (
          <Loading message={search ? 'Searching notes...' : 'Loading notes...'} />
        ) : (
          <>
            {notes.length === 0 ? (
              <div className="empty-state">
                <p>No notes yet. Create your first note!</p>
              </div>
            ) : (
              <>
                {pinnedNotes.length > 0 && (
                  <section className="notes-section">
                    <h2>Pinned</h2>
                    <div className="notes-grid">
                      {pinnedNotes.map((note) => (
                        <NoteCard key={note._id} note={note} onDelete={handleDelete} onTogglePin={handleTogglePin} />
                      ))}
                    </div>
                  </section>
                )}

                {regularNotes.length > 0 && (
                  <section className="notes-section">
                    <h2>Recent</h2>
                    <div className="notes-grid">
                      {regularNotes.map((note) => (
                        <NoteCard key={note._id} note={note} onDelete={handleDelete} onTogglePin={handleTogglePin} />
                      ))}
                    </div>
                  </section>
                )}
              </>
            )}
          </>
        )}
      </main>
    </>
  );
}
