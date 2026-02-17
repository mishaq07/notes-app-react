import { useState, useEffect } from "react";

function NoteForm({ addNote, editNote }) {
  const [text, setText] = useState("");

  useEffect(() => {
    if (editNote) {
      setText(editNote.text);
    }
  }, [editNote]);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!text.trim()) return;

    addNote({
      id: editNote ? editNote.id : Date.now(),
      text,
    });

    setText("");
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Write a note..."
        value={text}
        onChange={(e) => setText(e.target.value)}
      />

      <button type="submit">
        {editNote ? "Update Note" : "Add Note"}
      </button>
    </form>
  );
}

export default NoteForm;
