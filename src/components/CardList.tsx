type CardItem = {
  id: string;
  name: string;
  price: string;
  limit?: string;
  available: number;
  bg?: string;
  forPlatform?: string;
};

const CARDS: CardItem[] = [
  {
    id: "amex1",
    name: "AMERICAN EXPRESS",
    price: "5000",
    limit: "1,00,000",
    available: 5000,
    bg: "bg-gradient-to-br from-[#d6ae45] via-[#e2c161] to-[#b88c22] text-black"
  },
  {
    id: "amex2",
    name: "AMERICAN EXPRESS",
    price: "3000",
    limit: "50,000",
    available: 2500,
    bg: "bg-gradient-to-br from-[#d6ae45] via-[#e2c161] to-[#b88c22] text-black"
  },
  {
    id: "vp1",
    name: "Visa Platinum",
    price: "800",
    limit: "75,000",
    forPlatform: "TIKTOK COIN",
    available: 1200,
    bg: "bg-[#185adb] text-white"
  },
  {
    id: "vp2",
    name: "Visa Platinum",
    price: "800",
    limit: "75,000",
    forPlatform: "PUBG UC",
    available: 1200,
    bg: "bg-[#185adb] text-white"
  },
  {
    id: "vc1",
    name: "Visa Classic",
    price: "1200",
    limit: "20,000",
    available: 800,
    bg: "bg-[#0f4b9e] text-white"
  },
  {
    id: "vc2",
    name: "Visa Classic",
    price: "2000",
    limit: "40,000",
    available: 1200,
    bg: "bg-[#0f4b9e] text-white"
  },
  {
    id: "vb1",
    name: "Visa Business",
    price: "3000",
    limit: "50,000",
    available: 2000,
    bg: "bg-[#0d6db5] text-white"
  },
  {
    id: "mc1",
    name: "Mastercard",
    price: "2000",
    limit: "5,00,000",
    available: 1000,
    bg: "bg-gradient-to-br from-[#2a3040] to-[#121621] text-white border border-white/5"
  },
  {
    id: "gold1",
    name: "Gold Card",
    price: "1200",
    limit: "8,000",
    available: 1500,
    bg: "bg-gradient-to-br from-[#ffd700] via-[#ffdf00] to-[#b88c22] text-black"
  },
  {
    id: "silver1",
    name: "Silver Card",
    price: "1800",
    limit: "20,000",
    available: 1200,
    bg: "bg-gradient-to-br from-[#e5e7eb] via-[#f3f4f6] to-[#9ca3af] text-black"
  }
];

export function CardList({ onBuy }: { onBuy: (card: CardItem) => void }) {
  return (
    <section className="px-4 py-16 max-w-3xl mx-auto flex flex-col items-center gap-12" id="cards">
      {CARDS.map((card, idx) => (
        <div key={card.id} className="w-full flex flex-col items-center">
          
          {card.forPlatform === "PUBG UC" && (
            <div className="text-[#ff7e1d] font-bold mb-4 text-xl mt-4">
              For PUBG UC
            </div>
          )}
          {card.forPlatform === "TIKTOK COIN" && (
            <div className="text-[#ff7e1d] font-bold mb-4 text-xl mt-4">
              For TIKTOK COIN
            </div>
          )}

          <div 
            onClick={() => onBuy(card)}
            className={`w-full max-w-[340px] aspect-[1.58/1] rounded-2xl p-5 flex flex-col justify-between shadow-xl relative overflow-hidden cursor-pointer transform transition-transform hover:scale-105 active:scale-95 ${card.bg}`}
          >
            {/* Visual elements */}
            <div className="absolute inset-0 bg-white/5 opacity-50 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0IiBoZWlnaHQ9IjQiPgo8cmVjdCB3aWR0aD0iNCIgaGVpZ2h0PSI0IiBmaWxsPSIjZmZmIiBmaWxsLW9wYWNpdHk9IjAuMDUiLz4KPC9zdmc+')] pointer-events-none mix-blend-overlay"></div>
            
            <div className="flex justify-between items-start relative z-10 w-full mb-1">
               <span className={`font-bold text-sm tracking-widest ${card.name === "AMERICAN EXPRESS" ? "opacity-80" : "opacity-90"}`}>{card.name}</span>
            </div>

            <div className="flex gap-2 relative z-10">
              <div className="w-10 h-8 rounded border border-black/10 bg-gradient-to-br from-[#e5e5e5] to-[#a3a3a3] shadow-inner opacity-90 overflow-hidden relative">
                 <div className="w-full h-px bg-black/20 absolute top-1/3" />
                 <div className="w-full h-px bg-black/20 absolute top-2/3" />
                 <div className="h-full w-px bg-black/20 absolute left-1/3" />
                 <div className="h-full w-px bg-black/20 absolute left-2/3" />
              </div>
              <div className="opacity-80 flex items-center">
                 <span className="text-base font-bold">))))</span>
              </div>
            </div>

            <div className="flex-1 flex items-center justify-center relative z-10">
               {card.name === "AMERICAN EXPRESS" && (
                 <div className="absolute inset-0 flex items-center justify-center opacity-80 pointer-events-none">
                   <div className="w-20 h-20 rounded-full border border-black/20 bg-black/5 flex items-center justify-center">
                      <span className="text-3xl grayscale">🏛️</span>
                   </div>
                 </div>
               )}
            </div>

            <div className="mt-auto relative z-10">
               <div className={`font-mono text-xl sm:text-[22px] tracking-[0.1em] mb-2 ${card.name === "AMERICAN EXPRESS" ? 'opacity-80' : 'drop-shadow-md text-white'}`}>
                 4000 1234 5678 9010
               </div>
               
               {card.limit && (
                 <div className={`text-[10px] font-mono opacity-80 ${card.name === "AMERICAN EXPRESS" ? '' : 'text-white'}`}>
                   LIMIT ₹{card.limit}
                 </div>
               )}
               <div className="flex items-end text-[10px] font-mono mt-1 opacity-80">
                 <div className="flex flex-col items-center">
                   <span className="text-[6px] tracking-wider uppercase">Good<br/>Thru</span>
                 </div>
                 <span className="ml-1 text-sm font-semibold">12/30</span>
               </div>
            </div>
            
            {card.name.includes("Mastercard") && (
              <div className="absolute bottom-5 right-5 flex items-center opacity-90">
                <div className="w-10 h-10 bg-[#eb001b] rounded-full"></div>
                <div className="w-10 h-10 bg-[#f79e1b] rounded-full -ml-4 mix-blend-screen opacity-90"></div>
              </div>
            )}
            
            {(card.name.includes("Visa") || card.name.includes("Platinum") || card.name.includes("Classic") || card.name.includes("Business")) && (
              <div className="absolute bottom-4 right-4 font-bold text-2xl italic tracking-tighter opacity-90 text-white drop-shadow">
                VISA
              </div>
            )}
          </div>

          <div className="mt-6 text-center flex flex-col gap-1 items-center">
            <div className="text-[#ff7e1d] font-bold text-2xl">
              {card.price}₹
            </div>
            <div className="text-slate-400 text-sm">
              Available Cards: {card.available}
            </div>
          </div>
          
        </div>
      ))}
    </section>
  );
}
