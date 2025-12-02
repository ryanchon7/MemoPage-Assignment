import { useState, useEffect } from "react";
import "./App.css";
import NoteForm from "./components/NoteForm.jsx";
import NoteList from "./components/NoteList.jsx";
import NoteItem from "./components/NoteItem.jsx";

export default function App() {
  const [notes, setNotes] = useState(() => {
    const saved = localStorage.getItem("notes");
    return saved ? JSON.parse(saved) : [];
  });

  const [search, setSearch] = useState("");

  useEffect(() => {
    localStorage.setItem("notes", JSON.stringify(notes));
  }, [notes]);

  const handleAdd = (title, content) => {
    const newNote = {
      id: Date.now(),
      title,
      content,
      createdAt: new Date().toISOString(),
    };
    setNotes((prev) => [newNote, ...prev]);
  };

  const handleUpdate = (id, fields) => {
    setNotes((prev) =>
      prev.map((note) => (note.id === id ? { ...note, ...fields } : note))
    );
  };

  const handleDelete = (id) => {
    if (!window.confirm("Delete this note?")) return;
    setNotes((prev) => prev.filter((note) => note.id !== id));
  };

  const filteredNotes = notes.filter((note) => {
    const text = (note.title + " " + note.content).toLowerCase();
    return text.includes(search.toLowerCase());
  });

  return (
    <div className="app">
      <header className="app-header">
        <h1>Notes</h1>
        <input
          className="search-input"
          type="text"
          placeholder="Search notes..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </header>

      <main className="app-main">
        <section className="form-section">
          <NoteForm onAdd={handleAdd} />
        </section>

        <section className="list-section">
          {filteredNotes.length === 0 ? (
            <p className="empty-text">There are no notes yet.</p>
          ) : (
            <NoteList
              notes={filteredNotes}
              onUpdate={handleUpdate}
              onDelete={handleDelete}
            />
          )}
        </section>
      </main>
    </div>
  );
}
