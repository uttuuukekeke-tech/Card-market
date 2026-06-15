import { Logo } from './Logo';

export function Footer({ onViewChange }: { onViewChange?: (view: 'home' | 'about' | 'contact') => void }) {
  const handleLinkClick = (e: React.MouseEvent, view: 'home' | 'about' | 'contact') => {
    e.preventDefault();
    if (onViewChange) {
      onViewChange(view);
    }
  };

  return (
    <footer className="w-full bg-[#121621] border-t border-white/5 pt-16">
      <div className="max-w-3xl mx-auto px-4 flex flex-col gap-16">
        
        <div className="flex flex-col items-start gap-4">
          <div className="bg-[#ff7e1d] text-white text-[10px] font-bold uppercase tracking-widest px-3 py-1.5 rounded">
            Who We Are
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white leading-tight">
            We have Sell Cards more than <br/> 500,000 people in global network
          </h2>
          <a href="#cards" onClick={() => { if(onViewChange) onViewChange('home'); window.location.hash = 'cards'; }} className="w-full sm:w-auto px-8 py-4 rounded bg-[#ff7e1d] text-white font-bold tracking-wide uppercase text-center mt-4 active:scale-95 transition-transform">
            Get Started
          </a>
        </div>

        <div className="flex flex-col gap-10">
          <div className="flex flex-col items-start gap-3">
            <div className="bg-[#ff7e1d] p-3 rounded">
              <span className="text-xl">🏆</span>
            </div>
            <h3 className="text-2xl font-bold text-white">Our Success</h3>
            <p className="text-slate-400 text-sm">We are Selling Cards From 5 Years.</p>
          </div>

          <div className="flex flex-col items-start gap-3">
            <div className="bg-[#181c28] p-3 rounded">
              <span className="text-xl">🛡️</span>
            </div>
            <h3 className="text-2xl font-bold text-white">Our Responsibility</h3>
            <p className="text-slate-400 text-sm">Our Responsibility is to Provide You Authentic And Real Card.</p>
          </div>
        </div>

        <div className="border-t border-white/10 py-10 flex flex-col items-center gap-6 mt-6 pb-20">
          <Logo />

          <nav className="flex flex-col items-center gap-4 text-slate-400 text-sm pt-4">
            <a href="#" onClick={(e) => handleLinkClick(e, 'home')} className="hover:text-white">Home</a>
            <a href="#" onClick={(e) => handleLinkClick(e, 'about')} className="hover:text-white">About</a>
            <a href="#" onClick={(e) => handleLinkClick(e, 'contact')} className="hover:text-white">Contact</a>
          </nav>

          <p className="text-slate-500 text-xs text-center mt-4">
            © Copyright 2026 <span className="text-[#ff7e1d]">hellmarket</span> All reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
