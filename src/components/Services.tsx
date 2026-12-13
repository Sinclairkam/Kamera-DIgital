import { services } from '../data';
import { 
  Monitor, 
  RefreshCw, 
  Globe, 
  Settings, 
  Check, 
  ShieldCheck,
  ArrowRight
} from 'lucide-react';

export default function Services() {
  
  const getIcon = (iconName: string, className: string) => {
    switch(iconName) {
      case 'Monitor':
        return <Monitor className={className} />;
      case 'RefreshCw':
        return <RefreshCw className={className} />;
      case 'Globe':
        return <Globe className={className} />;
      case 'Settings':
        return <Settings className={className} />;
      default:
        return <Monitor className={className} />;
    }
  };

  return (
    <section 
      id="services"
      className="py-20 md:py-28 bg-[#0B0F19] border-t border-slate-800 relative overflow-hidden"
    >
      {/* Background glow blur */}
      <div className="absolute bottom-1/4 right-1/4 w-[450px] h-[450px] bg-cyan-500/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-xs font-bold text-cyan-400 uppercase tracking-widest bg-cyan-400/10 px-3.5 py-1.5 rounded-full border border-cyan-400/20">
            Professional Offerings
          </span>
          <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight text-white">
            End-To-End Technical Solutions
          </h2>
          <p className="text-base md:text-lg text-slate-400 font-light leading-relaxed">
            I build hyper-fast, reliable digital infrastructure specifically optimized to establish online credibility and increase revenue for local enterprises.
          </p>
        </div>

        {/* 4-Card Service Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
          {services.map((service, index) => (
            <div 
              key={index}
              className="bg-[#161F30] border border-slate-800 hover:border-[#00D2FF]/50 rounded-2xl p-6 md:p-8 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1.5 hover:shadow-2xl hover:shadow-cyan-500/10 group text-left"
            >
              <div className="space-y-6">
                
                {/* Header with Icon & Title */}
                <div className="flex items-center space-x-4">
                  <div className="p-3.5 rounded-xl bg-[#0B0F19] border border-slate-700 text-[#00D2FF] group-hover:text-[#0B0F19] group-hover:bg-[#00D2FF] group-hover:border-cyan-300 transition-all duration-300 shadow-md">
                    {getIcon(service.iconName, "w-6 h-6")}
                  </div>
                  <div>
                    <h3 className="text-lg md:text-xl font-bold text-white tracking-tight group-hover:text-[#00D2FF] transition-colors duration-200">
                      {service.title}
                    </h3>
                    <span className="text-[10px] text-slate-500 font-mono tracking-wider uppercase">Deliverable Class</span>
                  </div>
                </div>

                {/* Main Short Description */}
                <p className="text-sm md:text-base text-slate-300 font-medium leading-relaxed">
                  {service.description}
                </p>

                {/* Comprehensive Long Description */}
                <p className="text-xs md:text-sm text-slate-400 font-light leading-relaxed border-t border-slate-900 pt-4">
                  {service.longDescription}
                </p>

                {/* Features Checkpoints */}
                <div className="space-y-2.5 pt-2">
                  <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Scope Includes:</div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {service.features.map((feature, idx) => (
                      <div key={idx} className="flex items-center space-x-2 text-xs text-slate-300">
                        <Check className="w-4 h-4 text-cyan-400 shrink-0" />
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>

              </div>

              {/* Card Footer Tag */}
              <div className="pt-6 border-t border-slate-900 mt-6 flex items-center justify-between">
                <span className="text-[10px] text-slate-500 font-mono flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-cyan-500" />
                  No Hidden Setup Fee
                </span>
                <span className="text-xs text-cyan-400 font-semibold group-hover:translate-x-1 transition-transform duration-300 flex items-center gap-1">
                  Scope Details <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
