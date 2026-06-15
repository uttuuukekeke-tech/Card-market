export function Contact() {
  return (
    <div className="w-full max-w-3xl mx-auto px-4 py-16 animate-in fade-in duration-500">
      <div className="text-center mb-12">
        <h2 className="text-3xl font-bold text-white mb-4">Contact Us</h2>
        <p className="text-slate-400">Have questions? We'd love to hear from you.</p>
      </div>

      <div className="bg-[#181c28] border border-white/5 rounded-xl p-6 sm:p-8">
        <h3 className="text-2xl font-bold text-white mb-6">Send a Message</h3>
        <form className="flex flex-col gap-5">
          <div className="flex flex-col gap-2">
            <label className="text-sm font-medium text-white">Full Name <span className="text-red-500">*</span></label>
            <input type="text" className="bg-[#121621] border border-white/10 rounded px-4 py-3 text-white focus:outline-none focus:border-[#ff7e1d]" />
          </div>
          <div className="flex flex-col gap-2">
            <label className="text-sm font-medium text-white">Email Address <span className="text-red-500">*</span></label>
            <input type="email" className="bg-[#121621] border border-white/10 rounded px-4 py-3 text-white focus:outline-none focus:border-[#ff7e1d]" />
          </div>
          <div className="flex flex-col gap-2">
            <label className="text-sm font-medium text-white">Subject <span className="text-red-500">*</span></label>
            <input type="text" className="bg-[#121621] border border-white/10 rounded px-4 py-3 text-white focus:outline-none focus:border-[#ff7e1d]" />
          </div>
          <div className="flex flex-col gap-2">
            <label className="text-sm font-medium text-white">Message <span className="text-red-500">*</span></label>
            <textarea rows={4} className="bg-[#121621] border border-white/10 rounded px-4 py-3 text-white focus:outline-none focus:border-[#ff7e1d] resize-none"></textarea>
          </div>
          <button type="button" className="mt-4 w-full py-4 rounded bg-[#ff7e1d] text-white font-bold tracking-wide uppercase transition-transform active:scale-95">
            Send Message
          </button>
        </form>
      </div>
    </div>
  );
}
