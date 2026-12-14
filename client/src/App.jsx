import { useState, useEffect } from "react";
import "./App.css";

const API_URL = "http://localhost:5000/api/notes";

function App() {
  const [notes, setNotes] = useState([]);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  const [editingId, setEditingId] = useState(null);
  const [editTitle, setEditTitle] = useState("");
  const [editContent, setEditContent] = useState("");

  useEffect(() => {
    fetch(API_URL)
      .then((response) => response.json())
      .then((data) => setNotes(data));
  }, []);

  async function addNote(event) {
    event.preventDefault();
    if (title.trim() === "") return;

    const response = await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title, content }),
    });
    const newNote = await response.json();

    setNotes([newNote, ...notes]);
    setTitle("");
    setContent("");
  }

  async function deleteNote(id) {
    const sure = window.confirm("Delete this note?");
    if (!sure) return;

    const response = await fetch(`${API_URL}/${id}`, { method: "DELETE" });
    if (!response.ok) return;

    setNotes(notes.filter((note) => note._id !== id));
  }

  function startEdit(note) {
    setEditingId(note._id);
    setEditTitle(note.title);
    setEditContent(note.content);
  }

  function cancelEdit() {
    setEditingId(null);
  }

  async function saveEdit(id) {
    if (editTitle.trim() === "") return;

    const response = await fetch(`${API_URL}/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title: editTitle, content: editContent }),
    });
    if (!response.ok) return;

    const updatedNote = await response.json();
    setNotes(notes.map((note) => (note._id === id ? updatedNote : note)));
    setEditingId(null);
  }

  return (
    <div className="app">
      <h1 className="title">📝 My Notes</h1>

      <form className="note-form" onSubmit={addNote}>
        <input
          type="text"
          placeholder="Title"
          value={title}
          onChange={(event) => setTitle(event.target.value)}
        />
        <textarea
          placeholder="Write your note here"
          value={content}
          onChange={(event) => setContent(event.target.value)}
        />
        <button type="submit" className="add-button">
          Add Note
        </button>
      </form>

      <h2 className="notes-heading">Your notes ({notes.length})</h2>

      {notes.length === 0 && (
        <p className="empty">No notes yet. Add your first one above!</p>
      )}

      {notes.map((note) =>
        note._id === editingId ? (
          <div className="note-card editing" key={note._id}>
            <input
              type="text"
              value={editTitle}
              onChange={(event) => setEditTitle(event.target.value)}
            />
            <textarea
              value={editContent}
              onChange={(event) => setEditContent(event.target.value)}
            />
            <div className="note-actions">
              <button className="save-button" onClick={() => saveEdit(note._id)}>
                Save
              </button>
              <button className="cancel-button" onClick={cancelEdit}>
                Cancel
              </button>
            </div>
          </div>
        ) : (
          <div className="note-card" key={note._id}>
            <h3>{note.title}</h3>
            <p>{note.content}</p>
            <small className="note-date">
              {new Date(note.createdAt).toLocaleDateString()}
            </small>
            <div className="note-actions">
              <button className="edit-button" onClick={() => startEdit(note)}>
                Edit
              </button>
              <button
                className="delete-button"
                onClick={() => deleteNote(note._id)}
              >
                Delete
              </button>
            </div>
          </div>
        )
      )}
    </div>
  );
}

export default App;