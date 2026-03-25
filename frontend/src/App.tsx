import { BrowserRouter as Router, Routes, Route, NavLink } from 'react-router-dom';
import Editor from './components/Editor';
import Notes from './components/Notes';
import LearningHub from './components/LearningHub';
import { Code2, BookOpen, GraduationCap } from 'lucide-react';

function App() {
  return (
    <Router>
      <div className="flex h-screen bg-dark-bg text-gray-100 font-sans selection:bg-primary-light selection:text-white">
        <aside className="w-72 border-r border-[rgba(255,255,255,0.05)] bg-[#13141f] p-6 flex flex-col shadow-2xl z-20">
          <div className="flex items-center space-x-4 mb-14 mt-4">
            <div className="w-12 h-12 bg-gradient-to-br from-primary-light to-primary rounded-2xl flex items-center justify-center shadow-lg shadow-primary/30">
              <Code2 className="text-white w-7 h-7" />
            </div>
            <h1 className="text-3xl font-black text-white tracking-tight">JavaLearn</h1>
          </div>
          
          <nav className="flex-1 space-y-3">
            <div className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-6 ml-2">Main Menu</div>
            <NavLink to="/editor" className={({isActive}) => `flex items-center px-5 py-4 rounded-2xl transition-all duration-300 font-bold text-md ${isActive ? 'bg-primary text-white shadow-xl shadow-primary/20 translate-x-2' : 'text-gray-400 hover:text-white hover:bg-white/5'}`}>
              <Code2 className="w-6 h-6 mr-4" /> IDE & Editor
            </NavLink>
            <NavLink to="/notes" className={({isActive}) => `flex items-center px-5 py-4 rounded-2xl transition-all duration-300 font-bold text-md ${isActive ? 'bg-primary text-white shadow-xl shadow-primary/20 translate-x-2' : 'text-gray-400 hover:text-white hover:bg-white/5'}`}>
              <BookOpen className="w-6 h-6 mr-4" /> Notes & Docs
            </NavLink>
            <NavLink to="/learning" className={({isActive}) => `flex items-center px-5 py-4 rounded-2xl transition-all duration-300 font-bold text-md ${isActive ? 'bg-primary text-white shadow-xl shadow-primary/20 translate-x-2' : 'text-gray-400 hover:text-white hover:bg-white/5'}`}>
              <GraduationCap className="w-6 h-6 mr-4" /> Learning Hub
            </NavLink>
          </nav>
        </aside>
        
        <main className="flex-1 flex flex-col bg-dark-bg overflow-hidden relative">
          <Routes>
            <Route path="/" element={
              <div className="flex flex-col items-center justify-center h-full text-center p-8 z-10">
                <div className="w-28 h-28 bg-dark-surface rounded-[2rem] mb-10 flex items-center justify-center shadow-2xl border border-[rgba(255,255,255,0.05)]">
                  <Code2 className="w-14 h-14 text-primary-light" />
                </div>
                <h2 className="text-6xl font-black text-white mb-8 tracking-tight">Welcome to JavaLearn</h2>
                <p className="text-2xl text-gray-400 max-w-3xl mx-auto leading-relaxed font-medium">The premier, high-contrast platform for developers to write, compile, and seamlessly master Java.</p>
              </div>
            } />
            <Route path="/editor" element={<Editor />} />
            <Route path="/notes" element={<Notes />} />
            <Route path="/learning" element={<LearningHub />} />
         </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
