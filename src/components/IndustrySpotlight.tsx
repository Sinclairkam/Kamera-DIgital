import { useState } from 'react';
import { spotlightIndustries } from '../data';
import { 
  Building2, 
  Church, 
  Wrench,
  Home,
  Utensils,
  AlertTriangle, 
  ShieldCheck, 
  TrendingUp, 
  XCircle,
  CheckCircle2
} from 'lucide-react';

export default function IndustrySpotlight() {
  const [activeTab, setActiveTab] = useState<string>('construction');

  const currentIndustry = spotlightIndustries.find(ind => ind.id === activeTab) || spotlightIndustries[0];

  const getIndustryIcon = (id: string, className: string) => {
    switch(id) {
      case 'construction':
        return <Building2 className={className} />;
      case 'churches':
        return <Church className={className} />;
      case 'services':
        return <Wrench className={className} />;
      case 'realestate':
        return <Home className={className} />;
      case 'restaurants':
        return <Utensils className={className} />;
      default:
        return <Building2 className={className} />;
    }
  };

  return (
    <section 
      id="industries"
      className="py-20 md:py-28 bg-[#0B0F19] relative overflow-hidden"
    >
      <div className="absolute top-1/2 left-0 w-[400px] h-[400px] bg-blue-500/5 blur-[120px] rounded-full pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-xs font-bold text-[#00D2FF] uppercase tracking-widest bg-[#00D2FF]/10 px-3.5 py-1.5 rounded-full border border-[#00D2FF]/20">
            Industry Spotlight
          </span>
          <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight text-white">
            Is a Facebook Page Enough?
          </h2>
          <p className="text-base md:text-lg text-slate-400 font-light leading-relaxed">
            Many local businesses rely entirely on temporary social media networks. Here is exactly why an independent, high-performance web platform is crucial for unlocking premium commercial contracts, global community reach, or automated bookings.
          </p>
        </div>

        {/* Dynamic Tab Switcher */}
        <div className="flex flex-wrap justify-center gap-3 md:gap-4 mb-12">
          {spotlightIndustries.map((industry) => (
            <button
              key={industry.id}
              onClick={() => setActiveTab(industry.id)}
              className={`flex items-center space-x-3 px-5 py-3.5 rounded-xl font-semibold text-sm md:text-base transition-all duration-300 border cursor-pointer ${
                activeTab === industry.id
                  ? 'bg-gradient-to-r from-[#00D2FF] to-[#3B82F6] text-white border-cyan-400 shadow-lg shadow-cyan-500/20'
                  : 'bg-[#161F30] text-slate-400 border-slate-800 hover:border-slate-700 hover:text-white'
              }`}
            >
              {getIndustryIcon(industry.id, `w-5 h-5 ${activeTab === industry.id ? 'text-[#0B0F19]' : 'text-[#00D2FF]'}`)}
              <span>{industry.tabLabel}</span>
            </button>
          ))}
        </div>

        {/* Main Spotlight Breakdown Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left Side: Social Media Trap (5 columns) */}
          <div className="lg:col-span-6 bg-[#161F30]/50 rounded-2xl border border-red-500/20 p-6 md:p-8 flex flex-col justify-between relative overflow-hidden group">
            {/* Soft background warning glow */}
            <div className="absolute -top-12 -right-12 w-24 h-24 bg-red-500/5 rounded-full blur-xl group-hover:bg-red-500/10 transition-all pointer-events-none" />
            
            <div className="space-y-6 text-left">
              <div className="flex items-center space-x-3">
                <div className="p-2.5 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400">
                  <AlertTriangle className="w-5 h-5" />
                </div>
                <h3 className="text-lg md:text-xl font-bold text-white">The Social Media Limitation</h3>
              </div>
              
              <div className="space-y-4">
                <h4 className="text-sm font-semibold text-red-400 uppercase tracking-wider">The Real Problem:</h4>
                <p className="text-sm md:text-base text-slate-400 font-light leading-relaxed">
                  {currentIndustry.socialMediaTrap}
                </p>
              </div>

              <ul className="space-y-3 pt-2 text-xs md:text-sm text-slate-500">
                <li className="flex items-center gap-2.5">
                  <XCircle className="w-4.5 h-4.5 text-red-500 shrink-0" />
                  <span>No corporate email (looks like an amateur side-gig)</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <XCircle className="w-4.5 h-4.5 text-red-500 shrink-0" />
                  <span>Buried by algorithmic feeds (zero structural search listing)</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <XCircle className="w-4.5 h-4.5 text-red-500 shrink-0" />
                  <span>Distracting ads and competitors shown on your profile</span>
                </li>
              </ul>
            </div>

            <div className="pt-6 border-t border-slate-800/60 mt-6 text-left">
              <span className="text-xs text-slate-500 font-mono italic">Result: Missed high-value partnerships &amp; local bookings</span>
            </div>
          </div>

          {/* Right Side: Web Advantage (7 columns) */}
          <div className="lg:col-span-6 bg-[#161F30] rounded-2xl border border-[#00D2FF]/20 p-6 md:p-8 flex flex-col justify-between relative overflow-hidden group shadow-xl">
            {/* Soft background cyan glow */}
            <div className="absolute -top-12 -right-12 w-32 h-32 bg-[#00D2FF]/10 rounded-full blur-2xl group-hover:bg-[#00D2FF]/15 transition-all pointer-events-none" />
            
            <div className="space-y-6 text-left">
              <div className="flex items-center space-x-3">
                <div className="p-2.5 rounded-lg bg-cyan-400/10 border border-cyan-400/20 text-[#00D2FF]">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <h3 className="text-lg md:text-xl font-bold text-white">The Independent Web Advantage</h3>
              </div>
              
              <div className="space-y-4">
                <h4 className="text-sm font-semibold text-[#00D2FF] uppercase tracking-wider">{currentIndustry.name} Strategy:</h4>
                <p className="text-sm md:text-base text-slate-300 font-light leading-relaxed">
                  {currentIndustry.webAdvantage}
                </p>
              </div>

              <div className="p-4 rounded-xl bg-[#0B0F19] border border-slate-800">
                <div className="text-xs font-bold text-[#00D2FF] uppercase tracking-wide mb-1">Engineered Spotlight Feature:</div>
                <p className="text-xs md:text-sm text-slate-400 font-medium">{currentIndustry.keyFeature}</p>
              </div>

              <ul className="space-y-3 text-xs md:text-sm text-slate-300">
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4.5 h-4.5 text-[#00D2FF] shrink-0" />
                  <span>Professional domain branding (info@yourcompany.co.zw)</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4.5 h-4.5 text-[#00D2FF] shrink-0" />
                  <span>High-authority Google indexing to dominate local searches</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4.5 h-4.5 text-[#00D2FF] shrink-0" />
                  <span>Pristine, lightning-fast layouts designed to capture leads 24/7</span>
                </li>
              </ul>
            </div>

            <div className="pt-6 border-t border-slate-800 mt-6 text-left">
              <span className="text-xs text-[#00D2FF] font-mono font-semibold flex items-center gap-1">
                ⚡ Full Authority &amp; Total Asset Ownership 
              </span>
            </div>
          </div>

        </div>

        {/* Real Regional Case Study (Highlight Banner) */}
        <div className="mt-12 bg-[#161F30] rounded-2xl border border-slate-800 p-6 md:p-8 relative overflow-hidden text-left" id="spotlight-case-study">
          <div className="absolute top-0 right-0 p-3 bg-cyan-400/10 text-[#00D2FF] text-xs font-mono font-bold uppercase rounded-bl-xl border-l border-b border-slate-800">
            Case Study Detail
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Case Study Copy (8 columns) */}
            <div className="lg:col-span-8 space-y-4">
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold bg-cyan-400/10 text-[#00D2FF] px-2.5 py-1 rounded">Local Zimbabwean Success</span>
                <span className="text-xs font-semibold text-slate-500 font-mono">Industry Solution</span>
              </div>
              <h3 className="text-xl md:text-2xl font-extrabold text-white">
                How {currentIndustry.caseStudy.title} Transformed Their Client Intake
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                <div className="space-y-1.5 p-3 rounded-xl bg-[#0B0F19] border border-slate-850">
                  <span className="text-[10px] font-bold text-red-400 uppercase tracking-wider">Before Website:</span>
                  <p className="text-xs text-slate-400 leading-relaxed font-light">{currentIndustry.caseStudy.before}</p>
                </div>
                <div className="space-y-1.5 p-3 rounded-xl bg-[#0B0F19] border border-slate-850">
                  <span className="text-[10px] font-bold text-emerald-400 uppercase tracking-wider">After Launch:</span>
                  <p className="text-xs text-slate-300 leading-relaxed font-light">{currentIndustry.caseStudy.after}</p>
                </div>
              </div>
            </div>

            {/* Case Study Metrics / ROI (4 columns) */}
            <div className="lg:col-span-4 bg-[#0B0F19] p-6 rounded-xl border border-slate-800 text-center space-y-2 flex flex-col justify-center items-center">
              <div className="p-3 bg-cyan-400/10 rounded-full border border-cyan-400/20 text-[#00D2FF] mb-2">
                <TrendingUp className="w-6 h-6" />
              </div>
              <span className="text-xs text-slate-400 uppercase font-bold tracking-wider">Quantifiable Outcome</span>
              <div className="text-sm md:text-base font-extrabold text-white tracking-tight leading-relaxed">
                {currentIndustry.caseStudy.metric}
              </div>
              <p className="text-[11px] text-slate-500 font-medium leading-normal max-w-[200px] mt-1">
                Proven return on digital setup verified within 180 days of launch.
              </p>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
