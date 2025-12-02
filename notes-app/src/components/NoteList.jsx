import NoteItem from "./NoteItem.jsx";

export default function NoteList({ notes, onUpdate, onDelete }) {
  return (
    <ul className="note-list">
      {notes.map((note) => (
        <NoteItem
          key={note.id}
          note={note}
          onUpdate={onUpdate}
          onDelete={onDelete}
        />
      ))}
    </ul>
  );
}
