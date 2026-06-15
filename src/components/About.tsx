import { CheckCircle, RefreshCcw, Globe, ShieldCheck, HeadphonesIcon } from 'lucide-react';

export function About() {
  return (
    <div className="w-full max-w-3xl mx-auto px-4 py-8 animate-in fade-in duration-500">
      
      {/* Hero Image */}
      <div className="rounded-2xl overflow-hidden mb-16 relative shadow-2xl shadow-black">
        <img 
          src="https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&q=80&w=800&h=800&blend=000000&blend-alpha=50" 
          alt="Hackers" 
          className="w-full h-auto object-cover opacity-80 mix-blend-lighten"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#121621] to-transparent"></div>
      </div>

      {/* Why Choose Us */}
      <div className="text-center mb-10">
        <h2 className="text-3xl font-bold text-white mb-2">Why Choose Us</h2>
        <p className="text-slate-400">Here's what makes us stand out from the competition</p>
      </div>

      <div className="flex flex-col gap-4 mb-20">
        <div className="bg-[#181c28] border border-white/5 rounded-xl p-8 flex flex-col items-center text-center">
          <div className="h-12 w-12 rounded-full bg-[#ff7e1d]/20 text-[#ff7e1d] flex items-center justify-center mb-4">
             <CheckCircle className="h-6 w-6" />
          </div>
          <h3 className="text-xl font-bold text-white mb-3">Verified Cards</h3>
          <p className="text-slate-400 text-sm leading-relaxed">
            Every card in our inventory is verified for authenticity before being listed.
          </p>
        </div>

        <div className="bg-[#181c28] border border-white/5 rounded-xl p-8 flex flex-col items-center text-center">
          <div className="h-12 w-12 rounded-full bg-[#ff7e1d]/20 text-[#ff7e1d] flex items-center justify-center mb-4">
             <RefreshCcw className="h-6 w-6" />
          </div>
          <h3 className="text-xl font-bold text-white mb-3">Refund Policy</h3>
          <p className="text-slate-400 text-sm leading-relaxed">
            Not satisfied? We offer hassle-free refunds on eligible purchases.
          </p>
        </div>

        <div className="bg-[#181c28] border border-white/5 rounded-xl p-8 flex flex-col items-center text-center">
          <div className="h-12 w-12 rounded-full bg-[#ff7e1d]/20 text-[#ff7e1d] flex items-center justify-center mb-4">
             <Globe className="h-6 w-6" />
          </div>
          <h3 className="text-xl font-bold text-white mb-3">Global Access</h3>
          <p className="text-slate-400 text-sm leading-relaxed">
            Serving customers from over 150 countries worldwide with localized support.
          </p>
        </div>

        <div className="bg-[#181c28] border border-white/5 rounded-xl p-8 flex flex-col items-center text-center">
          <div className="h-12 w-12 rounded-full bg-[#ff7e1d]/20 text-[#ff7e1d] flex items-center justify-center mb-4">
             <ShieldCheck className="h-6 w-6" />
          </div>
          <h3 className="text-xl font-bold text-white mb-3">Secure Transactions</h3>
          <p className="text-slate-400 text-sm leading-relaxed">
            All transactions are encrypted and protected with industry-standard security protocols.
          </p>
        </div>

        <div className="bg-[#181c28] border border-white/5 rounded-xl p-8 flex flex-col items-center text-center">
          <div className="h-12 w-12 rounded-full bg-[#ff7e1d]/20 text-[#ff7e1d] flex items-center justify-center mb-4">
             <HeadphonesIcon className="h-6 w-6" />
          </div>
          <h3 className="text-xl font-bold text-white mb-3">24/7 Support</h3>
          <p className="text-slate-400 text-sm leading-relaxed">
            Our dedicated support team is available around the clock to assist you with any issues.
          </p>
        </div>
      </div>

      {/* Our Achievements */}
      <div className="text-center mb-10">
        <h2 className="text-3xl font-bold text-white mb-2">Our Achievements</h2>
        <p className="text-slate-400">Numbers that speak for our success</p>
      </div>

      <div className="flex flex-col gap-4 pb-10">
        <div className="bg-[#181c28] border border-white/5 rounded-xl p-8 flex flex-col items-center text-center">
          <h3 className="text-3xl font-bold text-[#ff7e1d] mb-2">40,000+</h3>
          <p className="text-slate-400 text-sm">Happy Users</p>
        </div>

        <div className="bg-[#181c28] border border-white/5 rounded-xl p-8 flex flex-col items-center text-center">
          <h3 className="text-3xl font-bold text-[#ff7e1d] mb-2">38,532+</h3>
          <p className="text-slate-400 text-sm">Cards Sold</p>
        </div>

        <div className="bg-[#181c28] border border-white/5 rounded-xl p-8 flex flex-col items-center text-center">
          <h3 className="text-3xl font-bold text-[#ff7e1d] mb-2">150+</h3>
          <p className="text-slate-400 text-sm">Countries Served</p>
        </div>

        <div className="bg-[#181c28] border border-white/5 rounded-xl p-8 flex flex-col items-center text-center">
          <h3 className="text-3xl font-bold text-[#ff7e1d] mb-2">5+</h3>
          <p className="text-slate-400 text-sm">Years of Trust</p>
        </div>
      </div>

    </div>
  );
}
