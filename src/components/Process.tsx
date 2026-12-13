import { processSteps } from '../data';
import { Clock, CheckCircle2, ArrowDown, CalendarDays } from 'lucide-react';

export default function Process() {
  return (
    <section 
      id="process"
      className="py-20 md:py-28 bg-slate-950 relative overflow-hidden"
    >
      {/* Background decoration elements */}
      <div className="absolute top-1/2 right-0 w-[300px] h-[300px] bg-cyan-500/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
          <span className="text-xs font-bold text-cyan-400 uppercase tracking-widest bg-cyan-400/10 px-3.5 py-1.5 rounded-full border border-cyan-400/20">
            The 8-Day Strategy
          </span>
          <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight text-white">
            Structured Engineering Pipeline
          </h2>
          <p className="text-base md:text-lg text-slate-400 font-light leading-relaxed">
            I do not leave you guessing about timelines or progress. Here is the exact linear roadmap we follow from our initial strategy call to your live Google indexing.
          </p>
        </div>

        {/* Process Timeline Layout */}
        <div className="relative max-w-5xl mx-auto">
          
          {/* Vertical linking line for desktop, hidden on very small screens */}
          <div className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-cyan-400/30 via-slate-800 to-slate-900 -translate-x-1/2 pointer-events-none" />

          <div className="space-y-12 lg:space-y-20">
            {processSteps.map((step, index) => {
              const isEven = index % 2 === 0;

              return (
                <div 
                  key={index}
                  className={`flex flex-col lg:flex-row items-stretch gap-6 lg:gap-12 relative ${
                    isEven ? 'lg:flex-row-reverse' : ''
                  }`}
                >
                  
                  {/* Visual Node Dot (Desktop Only) */}
                  <div className="hidden lg:flex absolute left-1/2 -translate-x-1/2 top-6 items-center justify-center z-20">
                    <div className="w-10 h-10 rounded-full bg-slate-950 border-2 border-cyan-400 flex items-center justify-center text-xs font-extrabold text-cyan-400 shadow-lg shadow-cyan-400/20">
                      {step.step}
                    </div>
                  </div>

                  {/* Empty Spacer Column for layout balancing (Desktop Only) */}
                  <div className="hidden lg:block lg:w-1/2" />

                  {/* Step Card Content Column */}
                  <div className="w-full lg:w-1/2 text-left">
                    <div className="bg-[#161F30] border border-slate-850 hover:border-[#00D2FF]/30 rounded-2xl p-6 md:p-8 relative overflow-hidden transition-all duration-300 shadow-xl group">
                      
                      {/* Floating Step Badge behind content */}
                      <div className="absolute right-4 top-2 text-7xl font-extrabold text-slate-950 font-mono select-none opacity-40 group-hover:text-cyan-400/5 transition-colors duration-300">
                        {step.step}
                      </div>

                      {/* Content Body */}
                      <div className="space-y-4 relative z-10">
                        
                        {/* Title, Duration Badge */}
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
                          <h3 className="text-lg md:text-xl font-bold text-white tracking-tight flex items-center gap-2">
                            <span className="lg:hidden text-cyan-400 text-xs px-2 py-0.5 rounded bg-cyan-400/10 font-mono">
                              Step {step.step}
                            </span>
                            {step.title}
                          </h3>
                          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-950 border border-slate-800 text-cyan-400 text-xs font-semibold self-start sm:self-auto shrink-0 shadow-inner">
                            <Clock className="w-3.5 h-3.5" />
                            <span>{step.duration}</span>
                          </div>
                        </div>

                        {/* Step Description */}
                        <p className="text-xs md:text-sm text-slate-400 font-light leading-relaxed">
                          {step.description}
                        </p>

                        {/* Key Deliverables Section */}
                        <div className="pt-4 border-t border-slate-950/80 space-y-2">
                          <div className="text-[10px] font-bold text-slate-500 uppercase tracking-wider flex items-center gap-1.5">
                            <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400" />
                            Active Deliverables
                          </div>
                          
                          <div className="flex flex-wrap gap-1.5">
                            {step.deliverables.map((item, idx) => (
                              <span 
                                key={idx} 
                                className="text-[10px] md:text-xs font-semibold bg-slate-950 text-slate-300 px-2.5 py-1 rounded-md border border-slate-850"
                              >
                                {item}
                              </span>
                            ))}
                          </div>
                        </div>

                      </div>

                    </div>
                  </div>

                </div>
              );
            })}
          </div>

          {/* Bottom Banner Timeline Guarantee */}
          <div className="mt-16 text-center max-w-xl mx-auto p-4 rounded-xl bg-slate-900/40 border border-slate-850 flex items-center justify-center space-x-3">
            <CalendarDays className="w-5 h-5 text-cyan-400 shrink-0" />
            <p className="text-xs text-slate-400 font-light leading-normal">
              Need a specialized launch date? Let’s organize a compressed sprint during our consultation call.
            </p>
          </div>

        </div>

      </div>
    </section>
  );
}
