import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { Logo } from './Logo';

export function Header({ currentView, onViewChange }: { currentView: string, onViewChange: (view: 'home' | 'about' | 'contact') => void }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLinkClick = (e: React.MouseEvent, view: 'home' | 'about' | 'contact') => {
    e.preventDefault();
    onViewChange(view);
    setMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-[#121621] border-b border-white/5">
      <div className="mx-auto flex h-16 max-w-3xl items-center justify-between px-4">
        
        <div onClick={(e) => handleLinkClick(e, 'home')} className="cursor-pointer">
          <Logo />
        </div>

        <button 
          onClick={() => setMenuOpen(true)}
          className="text-white p-2"
        >
          <Menu className="h-6 w-6" />
        </button>
      </div>

      {menuOpen && (
        <div className="fixed inset-0 z-[100] bg-[#121621] flex flex-col items-center pt-6 px-4 touch-none">
          <div className="w-full flex justify-between items-center mb-16 max-w-3xl mx-auto">
            <div onClick={(e) => handleLinkClick(e, 'home')}>
              <Logo />
            </div>
            <button onClick={() => setMenuOpen(false)} className="text-white p-2">
              <X className="h-6 w-6" />
            </button>
          </div>

          <nav className="flex flex-col items-center gap-6 text-slate-400 mb-10 w-full text-base">
            <a href="#" onClick={(e) => handleLinkClick(e, 'home')} className={`hover:text-white pb-1 ${currentView === 'home' ? 'text-white border-b-2 border-[#ff7e1d]' : ''}`}>Home</a>
            <a href="#" onClick={(e) => handleLinkClick(e, 'about')} className={`hover:text-white pb-1 ${currentView === 'about' ? 'text-white border-b-2 border-[#ff7e1d]' : ''}`}>About</a>
            <a href="#cards" onClick={(e) => { e.preventDefault(); onViewChange('home'); setMenuOpen(false); setTimeout(() => window.location.hash = 'cards', 100); }} className="hover:text-white pb-1">Card</a>
            <a href="#" onClick={(e) => handleLinkClick(e, 'contact')} className={`hover:text-white pb-1 ${currentView === 'contact' ? 'text-white border-b-2 border-[#ff7e1d]' : ''}`}>Contact</a>
            
            <div onClick={() => alert('Temporary Error: English language selection is currently unavailable.')} className="flex items-center gap-2 mt-4 text-sm font-medium cursor-pointer">
              <span>🇺🇸</span> English <span className="text-xs">▼</span>
            </div>
          </nav>

          <div className="w-full max-w-xs flex flex-col gap-4 mt-8">
            <button onClick={() => window.location.reload()} className="w-full py-3 rounded bg-[#ff7e1d] text-white font-bold text-sm tracking-wide uppercase transition-transform active:scale-95">
              Sign In
            </button>
            <button onClick={() => setMenuOpen(false)} className="w-full py-3 rounded bg-[#ff7e1d] text-white font-bold text-sm tracking-wide uppercase transition-transform active:scale-95">
              Get Started
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
