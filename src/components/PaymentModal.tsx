import { useState } from 'react';
import { Copy, CheckCircle2, X } from 'lucide-react';

export function PaymentModal({ isOpen, onClose, card }: { isOpen: boolean, onClose: () => void, card: any }) {
  const [copied, setCopied] = useState(false);
  const upiId = "sushma1987@fam";

  if (!isOpen || !card) return null;

  const handleCopy = () => {
    navigator.clipboard.writeText(upiId);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Real QR generation pointing to UPI intent URI
  const qrCodeUrl = `https://api.qrserver.com/v1/create-qr-code/?size=250x250&color=121621&data=upi://pay?pa=${upiId}%26pn=RussianMarket%26am=${card.price}%26cu=INR`;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 backdrop-blur-sm p-4 overflow-y-auto">
      <div className="relative w-full max-w-[380px] rounded bg-[#181c28] border border-white/5 p-6 shadow-2xl my-auto">
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-400 hover:text-white"
        >
          <X className="h-6 w-6" />
        </button>

        <div className="text-center mb-6 mt-2">
          <h3 className="text-xl font-bold text-white mb-2 uppercase tracking-wide">Complete Payment</h3>
          <p className="text-slate-400 text-sm">
            Pay <strong className="text-[#ff7e1d] text-lg">₹{card.price}</strong> for {card.name}
          </p>
          {card.limit && (
            <div className="inline-block px-3 py-1 bg-white/5 rounded mt-2 text-[#4ade80] text-xs font-bold tracking-widest">
              LIMIT: ₹{card.limit}
            </div>
          )}
        </div>

        <div className="bg-[#e9e7fa] p-4 rounded-xl flex flex-col items-center justify-center mb-6 max-w-[240px] mx-auto border-4 border-[#e9e7fa] shadow-lg relative overflow-hidden">
          <div className="text-[#121621] font-bold text-sm mb-3 font-mono">{upiId}</div>
          <img src={qrCodeUrl} alt="UPI QR Code" className="w-[180px] h-[180px] rounded bg-white mix-blend-multiply" />
          <div className="mt-4 flex gap-2 items-center opacity-80 h-4">
             {/* decorative footer of qr */}
             <span className="font-bold text-[#121621] text-xs">UPI</span>
          </div>
        </div>

        <div className="bg-black/40 rounded border border-white/5 p-4 mb-6 text-center">
          <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mb-3">Copy UPI ID Manually</p>
          <div className="flex items-center justify-between bg-[#121621] border border-white/10 rounded px-3 py-2">
            <span className="font-mono text-sm font-bold text-white truncate mr-2">
              {upiId}
            </span>
            <button 
              onClick={handleCopy}
              className="flex shrink-0 items-center gap-1 rounded bg-[#ff7e1d]/20 px-3 py-1.5 text-[10px] font-bold text-[#ff7e1d] hover:bg-[#ff7e1d]/30 uppercase transition-colors"
            >
              {copied ? <CheckCircle2 className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
              {copied ? 'COPIED' : 'COPY'}
            </button>
          </div>
        </div>

        <div className="border border-red-500/30 bg-red-500/10 p-4 mb-6 rounded text-left">
           <p className="text-red-400 text-xs font-bold uppercase tracking-wider mb-2">Important Instructions</p>
           <p className="text-slate-300 text-xs leading-relaxed">
             After paying, take a screenshot of your successful transaction. Send the <strong className="text-white">Screenshot + UTR Number</strong> to admin to receive your card.
           </p>
        </div>

        <button 
          onClick={onClose}
          className="w-full py-4 rounded bg-[#ff7e1d] text-white font-bold text-xs uppercase tracking-widest transition-transform active:scale-95"
        >
          Verify Payment
        </button>
      </div>
    </div>
  );
}
