function NoteItem({ note, deleteNote, editHandler }) {
  return (
    <div className="note">
      <p>{note.text}</p>

      <div>
        <button onClick={() => editHandler(note)}>Edit</button>
        <button onClick={() => deleteNote(note.id)}>Delete</button>
      </div>
    </div>
  );
}

export default NoteItem;
