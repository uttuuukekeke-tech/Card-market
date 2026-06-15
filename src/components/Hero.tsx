export function Hero() {
  return (
    <section className="px-4 pt-8 pb-12 text-center max-w-3xl mx-auto flex flex-col items-center">
      <div className="mb-6 w-full max-w-[280px] mx-auto mix-blend-screen opacity-90">
        <img 
          src="https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&q=80&w=400&h=400&blend=000000&blend-alpha=50" 
          alt="Hacker"
          className="w-full h-auto object-cover rounded-xl"
        />
      </div>

      <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white mb-6 leading-tight">
        Welcome to <br />
        <span className="text-[#ff7e1d]">Hell Market</span>
      </h1>

      <p className="text-slate-300 leading-relaxed mb-10 px-2 text-sm sm:text-base">
        Welcome to hellmarket.shop, your #1 destination for high-quality carding solutions. Buy verified CCs, dumps, and virtual cards with 100% security and instant delivery across the globe.
      </p>

      <a href="#cards" className="w-full sm:w-auto px-8 py-4 rounded bg-[#ff7e1d] text-white font-bold tracking-wider text-sm uppercase transition-transform active:scale-95">
        Buy Verified Cards
      </a>
    </section>
  );
}
