import { useState } from 'react';
import { Logo } from './Logo';

export function Login({ onLogin }: { onLogin: () => void }) {
  const [isLoginMode, setIsLoginMode] = useState(true);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onLogin();
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden bg-[#121621] z-50">
      <div className="relative w-full max-w-sm p-8 rounded-xl bg-[#181c28] border border-white/5 shadow-2xl text-center">
        
        <div className="mb-8 flex flex-col items-center">
          <div className="flex flex-col items-center justify-center mb-4">
             <Logo />
          </div>
          <h2 className="text-2xl font-bold text-white mt-4">
            {isLoginMode ? 'Account Login' : 'Create Account'}
          </h2>
          <p className="text-slate-400 text-sm mt-2">
            {isLoginMode ? 'Welcome back to Hell Market' : 'Join Hell Market today'}
          </p>
        </div>
        
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          {!isLoginMode && (
            <input 
              type="text" 
              placeholder="Full Name" 
              required
              className="w-full px-4 py-3 rounded bg-black/20 border border-white/10 text-white placeholder:text-slate-500 focus:outline-none focus:border-[#ff7e1d] transition-colors"
            />
          )}
          <input 
            type="text" 
            placeholder="User ID / Username" 
            required
            className="w-full px-4 py-3 rounded bg-black/20 border border-white/10 text-white placeholder:text-slate-500 focus:outline-none focus:border-[#ff7e1d] transition-colors"
          />
          <input 
            type="password" 
            placeholder="Password" 
            required
            className="w-full px-4 py-3 rounded bg-black/20 border border-white/10 text-white placeholder:text-slate-500 focus:outline-none focus:border-[#ff7e1d] transition-colors"
          />
          
          <button 
            type="submit"
            className="w-full mt-2 py-3.5 rounded bg-[#ff7e1d] text-white font-bold tracking-wide uppercase transition-transform active:scale-95"
          >
            {isLoginMode ? 'SIGN IN' : 'REGISTER'}
          </button>
        </form>

        <div className="mt-6 text-sm text-slate-400">
          {isLoginMode ? (
            <p>
              New User?{' '}
              <button type="button" onClick={() => setIsLoginMode(false)} className="text-[#ff7e1d] font-bold hover:underline">
                Create Account
              </button>
            </p>
          ) : (
            <p>
              Already have an account?{' '}
              <button type="button" onClick={() => setIsLoginMode(true)} className="text-[#ff7e1d] font-bold hover:underline">
                Sign In
              </button>
            </p>
          )}
        </div>
        
      </div>
    </div>
  );
}
