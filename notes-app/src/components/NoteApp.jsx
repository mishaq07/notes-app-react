import { useState, useEffect } from "react";
import NoteForm from "./NoteForm.jsx";
import NoteList from "./NoteList.jsx";
import "../Notes.css";

function NoteApp() {
  const [notes, setNotes] = useState([]);
  const [editNote, setEditNote] = useState(null);

  // Load notes
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("notes"));
    if (saved) setNotes(saved);
  }, []);

  // Save notes
  useEffect(() => {
    localStorage.setItem("notes", JSON.stringify(notes));
  }, [notes]);

  const addNote = (note) => {
    if (editNote) {
      setNotes(notes.map((n) => (n.id === editNote.id ? note : n)));
      setEditNote(null);
    } else {
      setNotes([...notes, { ...note, id: Date.now() }]);
    }
  };

  const deleteNote = (id) => {
    setNotes(notes.filter((n) => n.id !== id));
  };

  const editHandler = (note) => {
    setEditNote(note);
  };

  const clearAll = () => {
    setNotes([]);
  };

  return (
    <div className="container">
      <h1>📝 Notes App</h1>

      <NoteForm addNote={addNote} editNote={editNote} />

      <button className="clear-btn" onClick={clearAll}>
        Clear All Notes
      </button>

      <NoteList
        notes={notes}
        deleteNote={deleteNote}
        editHandler={editHandler}
      />
    </div>
  );
}

export default NoteApp;
