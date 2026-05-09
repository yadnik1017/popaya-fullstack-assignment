import { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";

const API = "http://localhost:5000";

function App() {
  const [notes, setNotes] = useState([]);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    fetchNotes();
  }, []);

  const fetchNotes = async () => {
    try {
      setLoading(true);

      const res = await axios.get(`${API}/notes`);

      setNotes(res.data);
    } catch (error) {
      console.log(error);
      setMessage("Failed to fetch notes");
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!title || !content) {
      setMessage("Please fill all fields");
      return;
    }

    try {
      if (editingId) {
        await axios.put(`${API}/notes/${editingId}`, {
          title,
          content,
        });

        setMessage("Note updated successfully");
        setEditingId(null);
      } else {
        await axios.post(`${API}/notes`, {
          title,
          content,
        });

        setMessage("Note added successfully");
      }

      setTitle("");
      setContent("");

      fetchNotes();
    } catch (error) {
      console.log(error);
      setMessage("Something went wrong");
    }
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`${API}/notes/${id}`);

      setMessage("Note deleted successfully");

      fetchNotes();
    } catch (error) {
      console.log(error);
      setMessage("Delete failed");
    }
  };

  const handleEdit = (note) => {
    setTitle(note.title);
    setContent(note.content);
    setEditingId(note.id);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <div className="app">
      <div className="overlay"></div>

      <div className="container">
        <div className="header">
          <h1>Notes Manager</h1>
          <p>Create, edit and manage your notes easily.</p>
        </div>

        <form className="note-form" onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Enter note title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />

          <textarea
            placeholder="Write your note content..."
            value={content}
            onChange={(e) => setContent(e.target.value)}
          />

          <button type="submit">
            {editingId ? "Update Note" : "Add Note"}
          </button>
        </form>

        {message && <div className="message">{message}</div>}

        {loading ? (
          <div className="loader">Loading notes...</div>
        ) : notes.length === 0 ? (
          <div className="empty-state">
            No notes available. Create your first note.
          </div>
        ) : (
          <div className="notes-grid">
            {notes.map((note) => (
              <div className="note-card" key={note.id}>
                <div className="card-top">
                  <h3>{note.title}</h3>
                </div>

                <p>{note.content}</p>

                <div className="card-buttons">
                  <button
                    className="edit-btn"
                    onClick={() => handleEdit(note)}
                  >
                    Edit
                  </button>

                  <button
                    className="delete-btn"
                    onClick={() => handleDelete(note.id)}
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default App;