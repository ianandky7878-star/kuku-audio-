
import React from 'react';

interface HeaderProps {
  onLogoClick: () => void;
}

const Header: React.FC<HeaderProps> = ({ onLogoClick }) => {
  return (
    <header className="px-6 py-6 flex justify-between items-center border-b border-white/10 backdrop-blur-md sticky top-0 z-50">
      <div 
        className="flex items-center gap-2 cursor-pointer group"
        onClick={onLogoClick}
      >
        <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg group-hover:scale-110 transition">
          <i className="fas fa-microphone-lines text-white text-xl"></i>
        </div>
        <span className="text-xl font-bold tracking-tight">Hi, Kuku!</span>
      </div>
      
      <div className="flex items-center gap-4">
        <div className="px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-[10px] text-indigo-400 font-bold uppercase tracking-widest">
          Vocal Pro AI
        </div>
        <div className="text-xs text-gray-500 font-mono hidden sm:block">
          Offline Processing
        </div>
      </div>
    </header>
  );
};

export default Header;
