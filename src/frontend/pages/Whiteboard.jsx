import { useState, useEffect } from 'react';

export const Whiteboard = () => {
  const [notes, setNotes] = useState([]);
  const [draggedNote, setDraggedNote] = useState(null);
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });

  // Load notes from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem('whiteboard-notes');
    if (saved) {
      try {
        setNotes(JSON.parse(saved));
      } catch (e) {
        console.error('Failed to load notes:', e);
      }
    }
  }, []);

  // Save notes to localStorage whenever they change
  useEffect(() => {
    if (notes.length > 0) {
      localStorage.setItem('whiteboard-notes', JSON.stringify(notes));
    }
  }, [notes]);

  const addNote = () => {
    const colors = ['#FEF3C7', '#DBEAFE', '#FCE7F3', '#D1FAE5', '#E0E7FF', '#FED7AA'];
    const newNote = {
      id: Date.now(),
      content: '',
      x: Math.random() * (window.innerWidth - 400) + 100,
      y: Math.random() * (window.innerHeight - 400) + 100,
      color: colors[Math.floor(Math.random() * colors.length)],
      width: 250,
      height: 200,
      zIndex: notes.length
    };
    setNotes([...notes, newNote]);
  };

  const updateNoteContent = (id, content) => {
    setNotes(notes.map(note =>
      note.id === id ? { ...note, content } : note
    ));
  };

  const deleteNote = (id) => {
    setNotes(notes.filter(note => note.id !== id));
  };

  const bringToFront = (id) => {
    const maxZ = Math.max(...notes.map(n => n.zIndex), 0);
    setNotes(notes.map(note =>
      note.id === id ? { ...note, zIndex: maxZ + 1 } : note
    ));
  };

  const handleMouseDown = (e, note) => {
    if (e.target.tagName === 'TEXTAREA') return;

    setDraggedNote(note.id);
    bringToFront(note.id);

    const rect = e.currentTarget.getBoundingClientRect();
    setDragOffset({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top
    });
  };

  const handleMouseMove = (e) => {
    if (!draggedNote) return;

    const newX = e.clientX - dragOffset.x;
    const newY = e.clientY - dragOffset.y;

    setNotes(notes.map(note =>
      note.id === draggedNote
        ? { ...note, x: Math.max(0, newX), y: Math.max(0, newY) }
        : note
    ));
  };

  const handleMouseUp = () => {
    setDraggedNote(null);
  };

  const clearAll = () => {
    if (window.confirm('Delete all sticky notes? This cannot be undone.')) {
      setNotes([]);
      localStorage.removeItem('whiteboard-notes');
    }
  };

  return (
    <div
      className="relative w-full h-screen overflow-hidden bg-gradient-to-br from-gray-50 to-gray-100"
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      style={{
        backgroundImage: 'radial-gradient(circle, #e5e7eb 1px, transparent 1px)',
        backgroundSize: '30px 30px'
      }}
    >
      {/* Header */}
      <div className="absolute top-0 left-0 right-0 bg-white/80 backdrop-blur-sm shadow-sm z-50 px-6 py-4 flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">📌 Idea Whiteboard</h1>
          <p className="text-sm text-gray-600">Drag sticky notes around to organize your thoughts</p>
        </div>
        <div className="flex gap-3">
          <button
            onClick={addNote}
            className="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors shadow-sm font-semibold"
          >
            + New Sticky Note
          </button>
          {notes.length > 0 && (
            <button
              onClick={clearAll}
              className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors shadow-sm font-semibold"
            >
              Clear All
            </button>
          )}
        </div>
      </div>

      {/* Sticky Notes */}
      <div className="absolute inset-0 pt-24">
        {notes.length === 0 && (
          <div className="flex items-center justify-center h-full">
            <div className="text-center text-gray-400">
              <p className="text-xl mb-2">No sticky notes yet</p>
              <p className="text-sm">Click "New Sticky Note" to get started!</p>
            </div>
          </div>
        )}

        {notes.map(note => (
          <div
            key={note.id}
            onMouseDown={(e) => handleMouseDown(e, note)}
            className="absolute shadow-lg hover:shadow-xl transition-shadow"
            style={{
              left: `${note.x}px`,
              top: `${note.y}px`,
              width: `${note.width}px`,
              height: `${note.height}px`,
              backgroundColor: note.color,
              zIndex: note.zIndex,
              cursor: draggedNote === note.id ? 'grabbing' : 'grab',
              transform: draggedNote === note.id ? 'scale(1.02)' : 'scale(1)',
              transition: draggedNote === note.id ? 'none' : 'transform 0.2s'
            }}
          >
            {/* Note Header */}
            <div className="flex justify-between items-center px-3 py-2 border-b border-black/10 bg-black/5">
              <div className="flex gap-1">
                <div className="w-3 h-3 rounded-full bg-red-400 hover:bg-red-500 cursor-pointer transition-colors" onClick={() => deleteNote(note.id)} title="Delete"/>
                <div className="w-3 h-3 rounded-full bg-yellow-400" />
                <div className="w-3 h-3 rounded-full bg-green-400" />
              </div>
              <span className="text-xs text-gray-600 font-mono">#{note.id}</span>
            </div>

            {/* Note Content */}
            <textarea
              value={note.content}
              onChange={(e) => updateNoteContent(note.id, e.target.value)}
              onClick={() => bringToFront(note.id)}
              placeholder="Type your ideas here..."
              className="w-full h-[calc(100%-40px)] p-3 bg-transparent resize-none focus:outline-none text-gray-800 placeholder-gray-400"
              style={{
                fontFamily: '"Comic Sans MS", "Marker Felt", cursive',
                fontSize: '14px',
                lineHeight: '1.6'
              }}
            />
          </div>
        ))}
      </div>

      {/* Stats Footer */}
      {notes.length > 0 && (
        <div className="absolute bottom-4 right-4 bg-white/80 backdrop-blur-sm px-4 py-2 rounded-lg shadow-sm text-sm text-gray-600">
          {notes.length} sticky note{notes.length !== 1 ? 's' : ''}
        </div>
      )}
    </div>
  );
};
