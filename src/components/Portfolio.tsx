import { ExternalLink, TrendingUp, Sparkles, Smartphone, Eye } from 'lucide-react';

export default function Portfolio() {
  const featuredDeployments = [
    {
      title: "Khahlula Mbulazi Construction",
      type: "Live Production Asset",
      screenshot: "https://i.8upload.com/image/525b7e42ec9ab7cb/khahlulascreenshot.jpg",
      description: "A robust structural, clean project portfolio platform detailing major infrastructure works, materials galleries, and immediate instant booking features.",
      metric: "Outcome: Successfully secured $8,500 in local commercial contract bids.",
      link: "https://khahlulambulaziconstruction.co.zw/",
      linkLabel: "[ View Live Production Site ]"
    },
    {
      title: "Divine Healing & Prophetic Ministries",
      type: "Interactive High-Fidelity Concept",
      screenshot: "https://i.8upload.com/image/f02de7f97703fe19/divinescreenshot.jpg",
      description: "A modern media-centric platform optimized for community outreach, streaming archives, and structural event announcements.",
      metric: "Outcome: Designed to bypass algorithm restrictions and host diaspora updates securely.",
      link: "https://divine-healing-and-prophetic-ministries-934649722686.europe-west2.run.app/",
      linkLabel: "[ View Live Interactive Concept ]"
    },
    {
      title: "Guru Zimbabwe Appliance Repair & Construction",
      type: "Interactive High-Fidelity Concept",
      screenshot: "https://i.8upload.com/image/827810bc698fa49b/guruscreenshot.jpg",
      description: "A localized commercial service dashboard structured for high-conversion phone bookings, area coverage mappings, and clear service matrices.",
      metric: "Outcome: Formulated for immediate inbound mobile calls and local map indexing.",
      link: "https://guru-zimbabwe-660847796082.europe-west2.run.app/",
      linkLabel: "[ View Live Interactive Concept ]"
    }
  ];

  return (
    <section 
      id="portfolio"
      className="py-20 md:py-28 bg-[#0B0F19] relative overflow-hidden"
    >
      {/* Background glowing gradients */}
      <div className="absolute top-1/4 left-10 w-[300px] h-[300px] bg-cyan-400/5 blur-[100px] rounded-full pointer-events-none" />
      <div className="absolute bottom-1/4 right-10 w-[300px] h-[300px] bg-blue-500/5 blur-[100px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-xs font-bold text-[#00D2FF] uppercase tracking-widest bg-[#00D2FF]/10 px-3.5 py-1.5 rounded-full border border-[#00D2FF]/20 flex items-center gap-2 justify-center w-max mx-auto">
            <Sparkles className="w-3.5 h-3.5 animate-pulse" />
            <span>Curated Production Showcase</span>
          </span>
          <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight text-white">
            Featured Deployments
          </h2>
          <p className="text-base md:text-lg text-slate-400 font-light leading-relaxed">
            A handpicked selection of production assets and interactive high-fidelity concepts. This curated collection represents the standard of digital excellence deployed across our pipeline.
          </p>
        </div>

        {/* Portfolios Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch" id="portfolio-deployments-grid">
          {featuredDeployments.map((project, idx) => (
            <div 
              key={idx}
              className="bg-[#161F30] border border-slate-800 hover:border-[#00D2FF]/35 rounded-2xl p-6 md:p-8 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 group relative shadow-xl overflow-hidden"
            >
              {/* Top ambient glow on hover */}
              <div className="absolute top-0 inset-x-0 h-0.5 bg-gradient-to-r from-[#00D2FF] to-[#3B82F6] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

              <div>
                {/* 1. Realistic vertical smartphone device frame */}
                <div className="rounded-[2.5rem] border-[8px] border-slate-900 shadow-lg overflow-hidden bg-slate-950 w-full max-w-[240px] aspect-[9/19.5] mx-auto mb-4 relative group-hover:scale-[1.02] transition-transform duration-300">
                  {/* Speaker and notch area */}
                  <div className="absolute top-0 inset-x-0 h-3 bg-slate-900 z-30 flex justify-center items-center">
                    <div className="w-10 h-0.5 bg-slate-800 rounded-full" />
                  </div>
                  {/* Screenshot display */}
                  <img 
                    src={project.screenshot} 
                    alt={`${project.title} screenshot`} 
                    className="w-full h-full object-cover object-top pt-3"
                    referrerPolicy="no-referrer"
                  />
                  {/* Quick view icon on hover */}
                  <div className="absolute inset-0 bg-slate-950/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <div className="p-3 bg-[#0B0F19]/80 backdrop-blur-sm rounded-full text-[#00D2FF] border border-[#00D2FF]/20">
                      <Smartphone className="w-5 h-5 animate-bounce" />
                    </div>
                  </div>
                </div>

                {/* Info and text */}
                <div className="space-y-3 pt-3 text-left">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold text-[#00D2FF] uppercase tracking-wider bg-[#00D2FF]/10 px-2.5 py-0.5 rounded border border-[#00D2FF]/20">
                      {project.type}
                    </span>
                  </div>
                  
                  <h3 className="text-lg md:text-xl font-bold text-white tracking-tight group-hover:text-[#00D2FF] transition-colors duration-250">
                    {project.title}
                  </h3>

                  <p className="text-xs md:text-sm text-slate-400 font-light leading-relaxed">
                    {project.description}
                  </p>
                </div>
              </div>

              {/* Metric highlights & Interactive button */}
              <div className="pt-6 border-t border-slate-900 mt-6 space-y-4 text-left">
                <div className="p-3 rounded-lg bg-[#0B0F19] border border-slate-800 flex items-start space-x-2.5">
                  <TrendingUp className="w-4 h-4 text-[#00D2FF] shrink-0 mt-0.5" />
                  <span className="text-[11px] font-medium text-slate-300 leading-snug">
                    {project.metric}
                  </span>
                </div>

                <a 
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3 px-4 rounded-xl bg-[#0B0F19] hover:bg-[#00D2FF]/10 text-xs text-center font-bold text-white hover:text-[#00D2FF] border border-slate-800 hover:border-[#00D2FF]/30 transition-all flex items-center justify-center space-x-2 cursor-pointer group-hover:shadow-lg"
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>{project.linkLabel}</span>
                </a>
              </div>

            </div>
          ))}
        </div>

        {/* Subtle notice underneath the grid */}
        <div className="mt-12 text-center">
          <p className="text-xs text-slate-500 font-mono tracking-wide">
            * All featured concepts and sites are hosted on fast, highly redundant edge-servers for uninterrupted, latency-free reviews.
          </p>
        </div>

      </div>
    </section>
  );
}
