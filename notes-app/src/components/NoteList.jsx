import NoteItem from "./NoteItem";

function NoteList({ notes, deleteNote, editHandler }) {
  return (
    <div>
      {notes.length === 0 ? (
        <p>No notes yet...</p>
      ) : (
        notes.map((note) => (
          <NoteItem
            key={note.id}
            note={note}
            deleteNote={deleteNote}
            editHandler={editHandler}
          />
        ))
      )}
    </div>
  );
}

export default NoteList;
