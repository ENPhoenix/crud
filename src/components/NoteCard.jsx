import React from 'react';

const NoteCard = ({ note, onDelete }) => {
  return (
    <div className="note-card">
      <span className="note-content">{note.content}</span>
      <button 
        className="note-delete" 
        onClick={() => onDelete(note.id)}
        title="Удалить заметку"
      >
        ✕
      </button>
    </div>
  );
};

export default NoteCard;
