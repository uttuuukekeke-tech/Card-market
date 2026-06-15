export function Logo() {
  return (
    <div className="flex flex-col items-center justify-center">
      <svg
        viewBox="0 0 100 45"
        className="w-24 h-auto drop-shadow-md pb-1 text-white stroke-current fill-current"
      >
        <path d="M50 8c-1-3-4-5-6-4-1 1-2 3-1 6 1 2 2 3 4 3s2.5-1 3-5zm0 0c1-3 4-5 6-4 1 1 2 3 1 6-1 2-2 3-4 3s-2.5-1-3-5z" />
        <path d="M47 16l-38-12 18 10-22-2 20 8-25 5 32 5-22 8 38-5c4 5 13 5 18 4l0 2 6 0 0-2c5 1 14 1 18-4l38 5-22-8 32-5-25-5 20-8-22 2 18-10-38 12z" />
        <path d="M47 26l6 0l0 10l-3 4l-3-4z" fill="#121621" stroke="white" strokeWidth="1.2" />
        <circle cx="25" cy="28" r="1.5" fill="black" />
        <circle cx="75" cy="28" r="1.5" fill="black" />
      </svg>
      <span className="text-[9px] font-bold uppercase tracking-[0.2em] text-slate-300 mt-1">
        Hell Market
      </span>
    </div>
  );
}
