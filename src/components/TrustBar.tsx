import { Check, ShieldCheck, Zap, MessageSquare, Globe } from 'lucide-react';

export default function TrustBar() {
  const trustItems = [
    {
      icon: <ShieldCheck className="w-5 h-5 text-[#00D2FF] shrink-0" />,
      label: 'Mobile-First Engineering',
      description: 'Tested extensively on responsive mobile viewports.'
    },
    {
      icon: <MessageSquare className="w-5 h-5 text-[#00D2FF] shrink-0" />,
      label: 'Instant WhatsApp Integration',
      description: 'One-click chat start for immediate visitor contact.'
    },
    {
      icon: <Zap className="w-5 h-5 text-[#00D2FF] shrink-0" />,
      label: 'High-Speed Performance',
      description: 'Optimized to load fast on cellular mobile networks.'
    },
    {
      icon: <Globe className="w-5 h-5 text-[#00D2FF] shrink-0" />,
      label: 'Bulawayo & Regional Market Optimization',
      description: 'Engineered specifically for local .co.zw search visibility.'
    }
  ];

  return (
    <section className="bg-[#161F30] border-y border-slate-800 py-8 relative z-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-center">
          {trustItems.map((item, index) => (
            <div 
              key={index}
              className="flex items-start space-x-3.5 p-3 rounded-xl hover:bg-[#0B0F19]/40 transition-colors duration-200"
            >
              <div className="p-2 rounded-lg bg-[#0B0F19] border border-slate-800 flex items-center justify-center">
                {item.icon}
              </div>
              <div className="text-left">
                <h4 className="text-sm font-semibold text-white tracking-tight flex items-center gap-1.5">
                  {item.label}
                  <Check className="w-3.5 h-3.5 text-[#00D2FF] shrink-0" />
                </h4>
                <p className="text-xs text-slate-400 mt-0.5 leading-relaxed font-light">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

