import { useEffect, useState } from "react";

function App() {
  const [notes, setNotes] = useState([]);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [search, setSearch] = useState("");

  // GET all notes
  const fetchNotes = async () => {
    try {
      const response = await fetch("https://note-app-backend-f5pq.onrender.com/notes");

      const data = await response.json();

      console.log(data);

      setNotes(data.notes);
    } catch (error) {
      console.log("Error:", error);
    }
  };

  // CREATE note
  const createNote = async () => {
    try {
      const response = await fetch("https://note-app-backend-f5pq.onrender.com/notes", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          title: title,
          content: content,
        }),
      });

      const data = await response.json();

      console.log(data);

      // Form clear
      setTitle("");
      setContent("");

      // Notes dobara fetch karo
      fetchNotes();
    } catch (error) {
      console.log("Error:", error);
    }
  };
  const deleteNote = async (id) => {
  try {
    const response = await fetch(`https://note-app-backend-f5pq.onrender.com/notes/${id}`, {
      method: "DELETE",
    });

    const data = await response.json();

    console.log(data);

    // Notes ko dobara fetch karo
    fetchNotes();

  } catch (error) {
    console.log("Error:", error);
  }
};
const editNote = (note) => {
  setTitle(note.title);
  setContent(note.content);
  setEditingId(note._id);
};
const updateNote = async () => {
  try {
    const response = await fetch(
      `https://note-app-backend-f5pq.onrender.com/notes/${editingId}`,
      {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          title: title,
          content: content,
        }),
      }
    );

    const data = await response.json();

    console.log(data);

    setTitle("");
    setContent("");
    setEditingId(null);

    fetchNotes();
  } catch (error) {
    console.log("Error:", error);
  }
};
const togglePin = async (id) => {
  try {
    const response = await fetch(
      `https://note-app-backend-f5pq.onrender.com/notes/${id}/pin`,
      {
        method: "PATCH",
      }
    );

    const data = await response.json();

    console.log(data);

    fetchNotes();
  } catch (error) {
    console.log("Error:", error);
  }
};

const searchNotes = async () => {
  try {
    if (!search.trim()) {
      fetchNotes();
      return;
    }

    const response = await fetch(
      `https://note-app-backend-f5pq.onrender.com/notes/search?query=${search}`
    );

    const data = await response.json();

    console.log(data);

    setNotes(data.notes);
  } catch (error) {
    console.log("Error:", error);
  }
};

  // Page load hote hi notes fetch
  useEffect(() => {
    fetchNotes();
  }, []);
return (
  <div className="min-h-screen bg-gray-100 py-10">
    <div className="max-w-4xl mx-auto px-4">

      {/* Heading */}
      <h1 className="text-4xl font-bold text-center mb-8">
        Note App
      </h1>

      {/* Create Note */}
      <div className="bg-white p-6 rounded-xl shadow mb-6">

        <h2 className="text-2xl font-semibold mb-4">
          Create Note
        </h2>

        <input
          type="text"
          placeholder="Enter title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="w-full border border-gray-300 rounded-lg px-4 py-2 mb-4 outline-none focus:ring-2 focus:ring-blue-400"
        />

        <textarea
          placeholder="Enter content"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          className="w-full border border-gray-300 rounded-lg px-4 py-2 mb-4 h-32 resize-none outline-none focus:ring-2 focus:ring-blue-400"
        />

        {editingId ? (
          <button
            onClick={updateNote}
            className="bg-green-500 text-white px-5 py-2 rounded-lg hover:bg-green-600"
          >
            Update Note
          </button>
        ) : (
          <button
            onClick={createNote}
            className="bg-blue-500 text-white px-5 py-2 rounded-lg hover:bg-blue-600"
          >
            Add Note
          </button>
        )}
      </div>

      {/* Search */}
      <div className="bg-white p-6 rounded-xl shadow mb-6">

        <h2 className="text-2xl font-semibold mb-4">
          Search Notes
        </h2>

        <div className="flex gap-3">

          <input
            type="text"
            placeholder="Search notes..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="flex-1 border border-gray-300 rounded-lg px-4 py-2 outline-none focus:ring-2 focus:ring-blue-400"
          />

          <button
            onClick={searchNotes}
            className="bg-gray-800 text-white px-5 py-2 rounded-lg hover:bg-gray-900"
          >
            Search
          </button>

        </div>
      </div>

      {/* Notes */}
      <h2 className="text-2xl font-semibold mb-4">
        My Notes
      </h2>

      <div className="grid md:grid-cols-2 gap-5">

        {notes.map((note) => (

          <div
            key={note._id}
            className="bg-white p-5 rounded-xl shadow hover:shadow-lg transition"
          >

            <div className="flex justify-between items-start">

              <h3 className="text-xl font-bold">
                {note.title}
              </h3>

              {note.isPinned && (
                <span className="text-yellow-500">
                  📌
                </span>
              )}

            </div>

            <p className="text-gray-600 mt-3 mb-5">
              {note.content}
            </p>

            <div className="flex gap-2">

              <button
                onClick={() => editNote(note)}
                className="bg-blue-500 text-white px-3 py-1.5 rounded-lg hover:bg-blue-600"
              >
                Edit
              </button>

              <button
                onClick={() => deleteNote(note._id)}
                className="bg-red-500 text-white px-3 py-1.5 rounded-lg hover:bg-red-600"
              >
                Delete
              </button>

              <button
                onClick={() => togglePin(note._id)}
                className="bg-yellow-500 text-white px-3 py-1.5 rounded-lg hover:bg-yellow-600"
              >
                {note.isPinned ? "Unpin" : "Pin"}
              </button>

            </div>

          </div>

        ))}

      </div>

    </div>
  </div>
);
}

export default App;