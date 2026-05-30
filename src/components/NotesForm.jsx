import React, { useState } from 'react';

const NotesForm = ({ onAdd, loading }) => {
  const [content, setContent] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    
    const trimmedContent = content.trim();
    
    if (!trimmedContent) {
      setError('Введите текст заметки');
      return;
    }

    setError('');
    onAdd(trimmedContent);
    setContent('');
  };

  return (
    <form className="form" onSubmit={handleSubmit}>
      <input
        type="text"
        className={`input ${error ? 'error' : ''}`}
        placeholder="Введите текст заметки..."
        value={content}
        onChange={(e) => setContent(e.target.value)}
        disabled={loading}
      />
      <button 
        type="submit" 
        className="button button-primary"
        disabled={loading}
      >
        {loading ? 'Добавление...' : 'Добавить'}
      </button>
      {error && <span className="error-message">{error}</span>}
    </form>
  );
};

export default NotesForm;
