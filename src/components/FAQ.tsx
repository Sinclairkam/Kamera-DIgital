import { useState } from 'react';
import { faqs } from '../data';
import { 
  ChevronDown, 
  ChevronUp, 
  HelpCircle, 
  UserCheck, 
  MessageSquare, 
  TrendingUp, 
  ShieldAlert,
  Sparkles
} from 'lucide-react';

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleAccordion = (index: number) => {
    if (openIndex === index) {
      setOpenIndex(null);
    } else {
      setOpenIndex(index);
    }
  };

  const businessValues = [
    {
      icon: <UserCheck className="w-5 h-5 text-[#00D2FF]" />,
      title: 'Direct Engineering Communication',
      desc: 'No corporate salespeople, junior interns, or account managers. You speak and brainstorm directly with me, Sinclair Kamera, from strategic planning through to final deployment.'
    },
    {
      icon: <TrendingUp className="w-5 h-5 text-[#00D2FF]" />,
      title: 'Affordable Scale',
      desc: 'Get high-end agency quality without paying for physical office rents or executive overhead. Standardized, fixed-pricing ensures your return on investment is immediately clear.'
    },
    {
      icon: <Sparkles className="w-5 h-5 text-[#00D2FF]" />,
      title: 'Regional Market Understanding',
      desc: 'Optimized for local conditions. I optimize images to load over slower 3G/LTE mobile networks, integrate local Zimbabwe payment portals, and focus deeply on local Google SEO ranking.'
    }
  ];

  return (
    <section 
      id="faq"
      className="py-20 md:py-28 bg-[#0B0F19] border-t border-slate-800 relative overflow-hidden"
    >
      {/* Background neon glows */}
      <div className="absolute top-1/4 left-1/3 w-[300px] h-[300px] bg-cyan-500/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-xs font-bold text-[#00D2FF] uppercase tracking-widest bg-cyan-400/10 px-3.5 py-1.5 rounded-full border border-cyan-400/20">
            Common Inquiries
          </span>
          <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight text-white">
            Why Work With Me &amp; FAQs
          </h2>
          <p className="text-base md:text-lg text-slate-400 font-light leading-relaxed">
            Everything you need to know about domain rights, payment structures, local optimization, and long-term project support.
          </p>
        </div>

        {/* 2-Column Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-start">
          
          {/* Left Side: Why Work With Me (5 columns) */}
          <div className="lg:col-span-5 space-y-8 text-left" id="why-me">
            <div className="space-y-4">
              <span className="text-xs font-bold text-slate-500 uppercase font-mono tracking-wider">The Agency Alternative</span>
              <h3 className="text-2xl md:text-3xl font-extrabold text-white tracking-tight">
                A Code Partner Built For Business Growth
              </h3>
              <p className="text-sm md:text-base text-slate-400 font-light leading-relaxed">
                I operate as a solo boutique technical agency. My goal isn’t to write fancy, complex code for other developers; it’s to build secure platforms that help local Zimbabwean brands establish immediate trust.
              </p>
            </div>

            {/* Values Map */}
            <div className="space-y-6 pt-2">
              {businessValues.map((val, idx) => (
                <div key={idx} className="flex gap-4 p-4 rounded-xl bg-[#161F30] border border-slate-850 hover:border-slate-800 transition-colors duration-200">
                  <div className="p-2.5 rounded-lg bg-[#0B0F19] border border-slate-800 text-[#00D2FF] h-10 w-10 flex items-center justify-center shrink-0">
                    {val.icon}
                  </div>
                  <div className="space-y-1">
                    <h4 className="text-sm md:text-base font-bold text-white tracking-tight">{val.title}</h4>
                    <p className="text-xs md:text-sm text-slate-400 leading-relaxed font-light">{val.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Side: Accordion FAQ (7 columns) */}
          <div className="lg:col-span-7 space-y-4" id="faq-accordion-block">
            <div className="text-left mb-6 lg:hidden">
              <h3 className="text-xl font-bold text-white tracking-tight flex items-center gap-2">
                <HelpCircle className="w-5 h-5 text-cyan-400" />
                Frequently Asked Questions
              </h3>
            </div>

            <div className="space-y-3">
              {faqs.map((faq, index) => {
                const isExpanded = openIndex === index;

                return (
                  <div 
                    key={index}
                    className="bg-[#161F30] border border-slate-850 hover:border-slate-800 rounded-xl overflow-hidden transition-all duration-300"
                  >
                    {/* Header bar / Click toggle */}
                    <button
                      onClick={() => toggleAccordion(index)}
                      className="w-full px-5 py-4.5 flex justify-between items-center text-left text-white focus:outline-none focus:bg-slate-900/30 transition-colors cursor-pointer"
                      id={`faq-btn-${index}`}
                    >
                      <span className="text-xs sm:text-sm md:text-base font-bold tracking-tight text-slate-100 leading-tight">
                        {faq.question}
                      </span>
                      <span className="ml-4 p-1 rounded bg-[#0B0F19] border border-slate-800 text-[#00D2FF] shrink-0">
                        {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                      </span>
                    </button>

                    {/* Animated Panel (using height transition) */}
                    <div 
                      className={`transition-all duration-300 overflow-hidden text-left ${
                        isExpanded ? 'max-h-[300px] border-t border-slate-900' : 'max-h-0'
                      }`}
                    >
                      <div className="p-5 text-xs md:text-sm text-slate-400 leading-relaxed font-light bg-[#161F30]">
                        {faq.answer}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
