import { useState, useEffect } from "react";
import "./App.css";

const API_URL = "http://localhost:5000/api/notes";

function App() {
  const [notes, setNotes] = useState([]);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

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

      {notes.map((note) => (
        <div className="note-card" key={note._id}>
          <h3>{note.title}</h3>
          <p>{note.content}</p>
          <small className="note-date">
            {new Date(note.createdAt).toLocaleDateString()}
          </small>
        </div>
      ))}
    </div>
  );
}

export default App;