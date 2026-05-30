import React, { useState, useEffect, useCallback } from 'react';
import NotesForm from './components/NotesForm';
import NotesList from './components/NotesList';

const API_URL = 'http://localhost:7070/notes';

function App() {
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(false);
  const [error, setError] = useState('');

  const fetchNotes = useCallback(async () => {
    setFetching(true);
    setError('');
    
    try {
      const response = await fetch(API_URL);
      
      if (!response.ok) {
        throw new Error('Ошибка при загрузке заметок');
      }
      
      const data = await response.json();
      setNotes(data);
    } catch (err) {
      setError(err.message || 'Не удалось загрузить заметки');
      setNotes([]);
    } finally {
      setFetching(false);
    }
  }, []);

  useEffect(() => {
    fetchNotes();
  }, [fetchNotes]);

  const handleAddNote = async (content) => {
    setLoading(true);
    setError('');
    
    try {
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          id: 0,
          content: content,
        }),
      });
      
      if (!response.ok) {
        throw new Error('Ошибка при добавлении заметки');
      }
      
      await fetchNotes();
    } catch (err) {
      setError(err.message || 'Не удалось добавить заметку');
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteNote = async (id) => {
    setLoading(true);
    setError('');
    
    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: 'DELETE',
      });
      
      if (!response.ok) {
        throw new Error('Ошибка при удалении заметки');
      }
      
      await fetchNotes();
    } catch (err) {
      setError(err.message || 'Не удалось удалить заметку');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container">
      <h1>Заметки</h1>
      
      <NotesForm onAdd={handleAddNote} loading={loading} />
      
<button 
        className="button button-refresh" 
        onClick={fetchNotes}
        disabled={fetching}
        style={{ color: fetching ? '#999' : '#228B22', borderColor: fetching ? '#999' : '#228B22' }}
      >
        ↻ Обновить
      </button>
      
      <NotesList 
        notes={notes} 
        onDelete={handleDeleteNote}
        loading={fetching}
        error={error}
      />
    </div>
  );
}

export default App;
