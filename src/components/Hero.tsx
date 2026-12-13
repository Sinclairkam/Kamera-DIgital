import { ArrowRight, CheckCircle, Shield, Sparkles } from 'lucide-react';

interface HeroProps {
  onConsultationClick: () => void;
  onPackagesClick: () => void;
}

export default function Hero({ onConsultationClick, onPackagesClick }: HeroProps) {
  return (
    <section 
      id="hero"
      className="relative pt-32 pb-20 md:pt-40 md:pb-28 bg-[#0B0F19] overflow-hidden"
    >
      {/* Background radial gradient glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-cyan-500/10 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute top-1/3 right-10 w-[300px] h-[300px] bg-blue-600/10 blur-[100px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Copywriting Content - Left 7 columns on large desktop */}
          <div className="lg:col-span-7 space-y-6 md:space-y-8 text-left">
            <div className="inline-flex items-center gap-2 bg-[#00D2FF]/10 text-[#00D2FF] px-3 py-1 rounded-full text-xs font-bold uppercase tracking-widest border border-[#00D2FF]/20 animate-pulse">
              <Sparkles className="w-3.5 h-3.5" />
              <span>⚡ High-Performance Digital Solutions</span>
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-white leading-tight">
              Professional Websites Built For <br className="hidden md:inline" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00D2FF] to-[#3B82F6]">
                Growing Businesses
              </span>
            </h1>

            <p className="text-base sm:text-lg md:text-xl text-slate-400 max-w-2xl font-light leading-relaxed">
              Ditch slow, outdated pages and quiet social accounts. I build lightning-fast web platforms designed specifically to turn search traffic into active phone calls, site bookings, and undisputed regional market authority.
            </p>

            {/* Micro value items */}
            <div className="grid grid-cols-2 gap-y-3 gap-x-4 max-w-lg pt-2" id="hero-trust-bullets">
              <div className="flex items-center space-x-2">
                <CheckCircle className="w-4 h-4 text-[#00D2FF] shrink-0" />
                <span className="text-xs sm:text-sm font-medium text-slate-300">Zimbabwe .co.zw Ready</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle className="w-4 h-4 text-[#00D2FF] shrink-0" />
                <span className="text-xs sm:text-sm font-medium text-slate-300">WhatsApp Lead Integrations</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle className="w-4 h-4 text-[#00D2FF] shrink-0" />
                <span className="text-xs sm:text-sm font-medium text-slate-300">100% Mobile Optimized</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle className="w-4 h-4 text-[#00D2FF] shrink-0" />
                <span className="text-xs sm:text-sm font-medium text-slate-300">Weekly Security Backups</span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-4" id="hero-action-buttons">
              <button
                onClick={onConsultationClick}
                id="hero-primary-btn"
                className="bg-gradient-to-r from-[#00D2FF] to-[#3B82F6] text-white px-8 py-4 rounded-xl font-bold flex items-center justify-center gap-2 shadow-xl shadow-cyan-500/25 hover:shadow-cyan-500/40 active:scale-[0.98] transition-all cursor-pointer"
              >
                Start Your Project
                <ArrowRight className="w-4.5 h-4.5 ml-1 transition-transform duration-300" />
              </button>
              
              <button
                onClick={onPackagesClick}
                id="hero-secondary-btn"
                className="border border-slate-700 hover:border-slate-500 text-white px-8 py-4 rounded-xl font-bold transition-all cursor-pointer"
              >
                View Packages
              </button>
            </div>

            {/* Safe Badging */}
            <div className="flex items-center space-x-6 pt-2 text-xs text-slate-500" id="hero-trust-badges">
              <div className="flex items-center space-x-1.5">
                <Shield className="w-3.5 h-3.5 text-cyan-500" />
                <span>Zero Hidden Fees</span>
              </div>
              <div>•</div>
              <div>Direct Engineering Support</div>
              <div>•</div>
              <div>Zimbabwe Region Optimized</div>
            </div>
          </div>

          {/* Smartphone Mockup Container - Right 5 columns */}
          <div className="lg:col-span-5 relative w-full mt-8 lg:mt-0" id="hero-mockup-block">
            {/* Ambient decorative glowing border ring behind mockup */}
            <div className="absolute -inset-1 rounded-[3rem] bg-gradient-to-r from-cyan-500 to-blue-600 opacity-25 blur-2xl animate-pulse pointer-events-none" />

            <div className="rounded-[3rem] border-[12px] border-slate-900 shadow-2xl relative overflow-hidden bg-slate-950 max-w-[280px] aspect-[9/19.5] mx-auto">
              {/* Speaker & camera notch area */}
              <div className="absolute top-0 inset-x-0 h-4 bg-slate-900 z-30 flex justify-center items-center">
                <div className="w-16 h-1 bg-slate-850 rounded-full" />
              </div>
              {/* Screenshot Image */}
              <img 
                src="https://i.8upload.com/image/525b7e42ec9ab7cb/khahlulascreenshot.jpg" 
                alt="Khahlula Mbulazi Construction Live Site Preview" 
                className="w-full h-full object-cover object-top pt-4"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
