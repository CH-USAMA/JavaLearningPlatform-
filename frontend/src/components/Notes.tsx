import { useState, useEffect } from 'react';
import { Plus, Edit3, Save, X, FileText } from 'lucide-react';

interface Note { id: number; title: string; content: string; topic?: string; }

export default function Notes() {
  const [notes, setNotes] = useState<Note[]>([]);
  const [activeNote, setActiveNote] = useState<Note | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState('');
  const [editContent, setEditContent] = useState('');

  useEffect(() => {
    setNotes([
      { id: 1, title: 'Java OOP Overview', content: '# Object Oriented\nJava is strictly OOP. Everything is an object except for primitives like `int` and `boolean`.', topic: 'OOP' },
      { id: 2, title: 'HashMap vs ConcurrentHashMap', content: 'HashMap is unsynchronized. ConcurrentHashMap allows lock-free reads, making it ideal for multithreaded apps.', topic: 'Collections' }
    ]);
  }, []);

  const saveNote = () => {
    if (!editTitle.trim()) return;
    const newNote = { id: activeNote?.id || Date.now(), title: editTitle, content: editContent, topic: 'General' };
    setNotes(prev => activeNote ? prev.map(n => n.id === activeNote.id ? newNote : n) : [newNote, ...prev]);
    setActiveNote(newNote);
    setIsEditing(false);
  };

  return (
    <div className="flex h-full w-full">
      <div className="w-96 border-r border-[#1e202e] bg-[#0f111a] flex flex-col">
        <div className="p-8 border-b border-[#1e202e] flex justify-between items-center">
          <h2 className="text-2xl font-black text-white tracking-tight">My Notes</h2>
          <button onClick={() => { setActiveNote(null); setEditTitle(''); setEditContent(''); setIsEditing(true); }} className="w-10 h-10 flex items-center justify-center rounded-xl bg-primary hover:bg-primary-light text-white transition shadow-lg shadow-primary/20">
            <Plus className="w-6 h-6" />
          </button>
        </div>
        <div className="flex-1 overflow-auto p-6 space-y-4">
          {notes.map(note => (
            <div key={note.id} onClick={() => { setActiveNote(note); setIsEditing(false); }} className={`p-5 rounded-2xl cursor-pointer transition-all duration-200 border ${activeNote?.id === note.id ? 'bg-primary/10 border-primary/30 shadow-md transform scale-[1.02]' : 'bg-[#161824] border-transparent hover:bg-[#1c1f2e]'}`}>
              <h3 className={`font-bold text-lg mb-2 ${activeNote?.id === note.id ? 'text-primary-light' : 'text-gray-100'}`}>{note.title}</h3>
              <p className="text-sm text-gray-500 line-clamp-2 leading-relaxed">{note.content}</p>
            </div>
          ))}
        </div>
      </div>
      <div className="flex-1 overflow-auto bg-[#0a0b10] flex flex-col items-center scroll-smooth">
        {activeNote && !isEditing ? (
          <div className="w-full max-w-5xl p-16 animate-fade-in">
            <div className="flex justify-between items-end mb-12 pb-8 border-b border-[#1e202e]">
               <div>
                  <span className="inline-block px-4 py-1.5 mb-6 text-xs font-black uppercase tracking-widest text-primary border border-primary/30 rounded-full bg-primary/10">{activeNote.topic || 'General'}</span>
                  <h1 className="text-6xl font-black text-white tracking-tight leading-tight">{activeNote.title}</h1>
               </div>
               <button onClick={() => { setEditTitle(activeNote.title); setEditContent(activeNote.content); setIsEditing(true); }} className="flex items-center px-6 py-3 bg-white/5 hover:bg-white/10 text-white rounded-xl transition font-bold border border-white/10 shadow-sm">
                 <Edit3 className="w-5 h-5 mr-3" /> Edit Note
               </button>
            </div>
            <div className="text-gray-300 text-xl leading-loose whitespace-pre-wrap font-sans">
              {activeNote.content}
            </div>
          </div>
        ) : isEditing ? (
          <div className="w-full max-w-5xl p-16 flex flex-col h-full animate-fade-in">
             <div className="mb-10 pb-8 border-b border-[#1e202e] flex justify-between items-center">
               <input value={editTitle} onChange={(e) => setEditTitle(e.target.value)} placeholder="Untitled Note" className="text-6xl font-black bg-transparent text-white focus:outline-none placeholder-gray-800 w-full tracking-tight leading-tight" autoFocus />
               <div className="flex space-x-4 ml-8 shrink-0">
                 <button onClick={() => setIsEditing(false)} className="px-6 py-3 font-bold text-gray-400 hover:text-white bg-[#1a1c28] rounded-xl transition"><X className="w-6 h-6" /></button>
                 <button onClick={saveNote} className="px-8 py-3 font-black bg-primary text-white rounded-xl hover:bg-primary-light transition flex justify-center items-center shadow-lg shadow-primary/25"><Save className="w-5 h-5 mr-3" /> Save Changes</button>
               </div>
             </div>
             <textarea value={editContent} onChange={(e) => setEditContent(e.target.value)} placeholder="Start writing your thoughts here..." className="flex-1 w-full bg-transparent text-gray-300 text-xl leading-loose focus:outline-none resize-none placeholder-gray-800 font-sans" />
          </div>
        ) : (
           <div className="m-auto text-center p-12">
              <div className="w-24 h-24 bg-[#13141f] rounded-3xl mx-auto mb-8 flex items-center justify-center border border-[#1e202e] rotate-3 shadow-2xl">
                 <FileText className="w-12 h-12 text-primary/50" />
              </div>
              <h2 className="text-3xl font-black text-gray-300 mb-3 tracking-tight">Select a Document</h2>
              <p className="text-lg text-gray-600">Choose a note from the sidebar or quickly create a new one.</p>
           </div>
        )}
      </div>
    </div>
  );
}
