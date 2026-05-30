import React from 'react';
import NoteCard from './NoteCard';

const NotesList = ({ notes, onDelete, loading, error }) => {
  if (loading) {
    return <div className="loading">Загрузка заметок...</div>;
  }

  if (error) {
    return <div className="error">{error}</div>;
  }

  if (notes.length === 0) {
    return <div className="empty">Заметок пока нет. Добавьте первую заметку!</div>;
  }

  return (
    <div className="notes-list">
      {notes.map((note) => (
        <NoteCard key={note.id} note={note} onDelete={onDelete} />
      ))}
    </div>
  );
};

export default NotesList;
