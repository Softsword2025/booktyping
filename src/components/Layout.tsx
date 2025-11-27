import React from 'react';
import { Link, Outlet } from 'react-router-dom';
import { BookOpen, Keyboard } from 'lucide-react';

export const Layout: React.FC = () => {
  return (
    <div className="min-h-screen text-stone-800 font-sans selection:bg-amber-200 relative z-10">

      <header className="border-b border-stone-200 bg-white/40 backdrop-blur-md sticky top-0 z-20">
        <div className="max-w-5xl mx-auto px-4 h-16 flex items-center justify-between">
          <Link 
            to="/" 
            className="flex items-center gap-2 text-xl font-serif font-bold text-amber-900 hover:opacity-80 transition-opacity"
          >
            <BookOpen className="w-6 h-6" />
            <span>NovelType</span>
          </Link>

          <nav className="flex gap-6 text-sm font-medium text-stone-700 drop-shadow-sm">
            <Link to="/" className="hover:text-amber-700 transition-colors">Library</Link>
            <a href="#" className="hover:text-amber-700 transition-colors">Stats</a>
            <a href="#" className="hover:text-amber-700 transition-colors">Settings</a>
          </nav>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8 relative z-10">
        <Outlet />
      </main>

      <footer className="border-t border-stone-200 mt-auto py-8 text-center text-stone-500 text-sm">
        <p>© 2025 NovelType. Practice with the classics.</p>
      </footer>

    </div>
  );
};
