import { pricingPackages } from '../data';
import { Check, Info, ShieldCheck, HeartHandshake, Zap, MessageSquare } from 'lucide-react';

interface PricingProps {
  onConsultationClick: (packageName?: string) => void;
}

export default function Pricing({ onConsultationClick }: PricingProps) {
  return (
    <section 
      id="pricing"
      className="py-20 md:py-28 bg-[#0B0F19] border-t border-slate-800 relative overflow-hidden"
    >
      {/* Background radial glow blur */}
      <div className="absolute top-1/3 left-1/4 w-[400px] h-[400px] bg-blue-500/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-xs font-bold text-cyan-400 uppercase tracking-widest bg-cyan-400/10 px-3.5 py-1.5 rounded-full border border-cyan-400/20">
            Investment Overview
          </span>
          <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight text-white">
            Transparent, Fixed Packages
          </h2>
          <p className="text-base md:text-lg text-slate-400 font-light leading-relaxed">
            No endless hourly billing, no complex retainers, and zero hidden technical markup fees. Select a clean plan structured directly for your business scale.
          </p>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-6 items-stretch pt-4 max-w-6xl mx-auto">
          {pricingPackages.map((pkg, index) => (
            <div 
              key={index}
              className={`rounded-2xl p-6 md:p-8 flex flex-col justify-between relative transition-all duration-300 text-left ${
                pkg.isPopular 
                  ? 'bg-[#161F30] border-2 border-[#00D2FF] lg:scale-[1.03] shadow-xl shadow-cyan-500/10 z-10 animate-pulse-glow' 
                  : 'bg-[#161F30] border border-slate-800 hover:border-slate-700 hover:-translate-y-1 z-0'
              }`}
            >
              
              {/* Highlight Badge */}
              {pkg.isPopular && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full text-xs font-extrabold text-[#0B0F19] bg-[#00D2FF] uppercase tracking-widest shadow-md">
                  ⭐ Most Popular
                </div>
              )}

              {/* Package Content */}
              <div className="space-y-6">
                
                {/* Package Name & Price */}
                <div className="space-y-2">
                  <h3 className="text-lg font-bold text-slate-400 uppercase tracking-wider">{pkg.name}</h3>
                  <div className="flex items-baseline space-x-1">
                    <span className="text-sm font-semibold text-slate-500">$</span>
                    <span className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight">{pkg.price}</span>
                    <span className="text-xs text-slate-500 font-mono font-medium ml-1">/ USD Flat-fee</span>
                  </div>
                  <p className="text-xs md:text-sm text-slate-400 font-light leading-relaxed pt-1">
                    {pkg.description}
                  </p>
                </div>

                {/* Features list */}
                <div className="space-y-3.5 border-t border-slate-900 pt-5">
                  <div className="text-xs font-bold text-slate-500 uppercase tracking-wider">Features Included:</div>
                  <div className="space-y-3">
                    {pkg.features.map((feature, i) => (
                      <div key={i} className="flex items-start space-x-3 text-xs md:text-sm text-slate-300">
                        <Check className="w-4 h-4 text-[#00D2FF] shrink-0 mt-0.5" />
                        <span className="leading-snug font-light">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>

              </div>

              {/* Package Call to Action Button */}
              <div className="pt-8 border-t border-slate-900 mt-8">
                <button
                  onClick={() => onConsultationClick(pkg.name)}
                  id={`pricing-${pkg.name.toLowerCase().replace(/\s+/g, '-')}-btn`}
                  className={`w-full py-3.5 px-4 rounded-xl text-sm font-bold tracking-wide active:scale-[0.98] transition-all cursor-pointer ${
                    pkg.isPopular
                      ? 'bg-gradient-to-r from-[#00D2FF] to-[#3B82F6] text-white shadow-lg shadow-cyan-500/20 hover:shadow-cyan-500/35'
                      : 'border border-slate-700 hover:border-slate-500 text-white hover:bg-slate-800'
                  }`}
                >
                  {pkg.cta}
                </button>
                <div className="text-center text-[10px] text-slate-500 font-mono mt-2.5">
                  {pkg.isPopular ? '⚡ Direct WhatsApp Lead Setup Included' : '✓ 50/50 payment split options'}
                </div>
              </div>

            </div>
          ))}
        </div>

        {/* Global Standard Inclusions Banner */}
        <div className="mt-16 bg-[#161F30] border border-slate-850 rounded-2xl p-6 md:p-8 max-w-5xl mx-auto text-left relative overflow-hidden">
          
          <div className="absolute top-0 right-0 p-3 bg-[#0B0F19] text-[10px] font-mono text-[#00D2FF] font-bold border-l border-b border-slate-850 uppercase rounded-bl-xl">
            Standard Guarantee
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            
            {/* Banner Left Copy */}
            <div className="md:col-span-8 space-y-4">
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold bg-[#00D2FF]/10 text-[#00D2FF] px-2 py-0.5 rounded">All Packages Guarantee</span>
                <span className="text-xs text-slate-500 font-mono">Infrastructure Standard</span>
              </div>
              <h4 className="text-lg md:text-xl font-bold text-white">
                Clean Structural Foundations &amp; Zero Hidden Fees
              </h4>
              <p className="text-xs md:text-sm text-slate-400 font-light leading-relaxed">
                Every single website I build comes standard with clean code structural foundations and zero hidden maintenance fees. Your codebase is hand-optimized for speed, fully secured with HTTPS, registered on Google Console, and linked to floating WhatsApp chats.
              </p>
            </div>

            {/* Banner Right Key Grid */}
            <div className="md:col-span-4 grid grid-cols-2 gap-3 pt-2 md:pt-0">
              <div className="flex items-center space-x-2">
                <div className="p-1.5 bg-[#0B0F19] rounded border border-slate-850 text-[#00D2FF]">
                  <ShieldCheck className="w-4 h-4" />
                </div>
                <span className="text-xs text-slate-300 font-medium">SSL Certificate</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="p-1.5 bg-[#0B0F19] rounded border border-slate-850 text-[#00D2FF]">
                  <HeartHandshake className="w-4 h-4" />
                </div>
                <span className="text-xs text-slate-300 font-medium">50/50 Payment</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="p-1.5 bg-[#0B0F19] rounded border border-slate-850 text-[#00D2FF]">
                  <Zap className="w-4 h-4" />
                </div>
                <span className="text-xs text-slate-300 font-medium">SEO Ready</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="p-1.5 bg-[#0B0F19] rounded border border-slate-850 text-[#00D2FF]">
                  <MessageSquare className="w-4 h-4" />
                </div>
                <span className="text-xs text-slate-300 font-medium">WhatsApp Leads</span>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
