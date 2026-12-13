import React, { useState } from 'react';
import { 
  MessageSquare, 
  Send, 
  Mail, 
  CheckCircle, 
  ShieldCheck, 
  PhoneCall, 
  Briefcase,
  ExternalLink,
  Info
} from 'lucide-react';

interface ContactFooterProps {
  selectedPackage?: string;
}

export default function ContactFooter({ selectedPackage = "" }: ContactFooterProps) {
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    phone: '',
    industry: 'construction',
    packageSelection: selectedPackage || 'essential',
    message: ''
  });

  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    // Simulate API connection
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 1200);
  };

  const handleWhatsAppDirect = () => {
    window.open("https://wa.me/263776619959?text=Hi%20Sinclair,%20I'm%20interested%20in%20a%20professional%20website%20consultation%20for%20my%20business!", '_blank');
  };

  return (
    <footer 
      id="consultation"
      className="bg-[#0B0F19] border-t border-slate-900 pt-24 pb-12 relative overflow-hidden text-left"
    >
      {/* Background radial glowing effects */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-cyan-500/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Main Banner Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-xs font-bold text-cyan-400 uppercase tracking-widest bg-cyan-400/10 px-3.5 py-1.5 rounded-full border border-cyan-400/20">
            Let's Collaborate
          </span>
          <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight text-white">
            Ready To Scale Your <br />
            Digital Infrastructure?
          </h2>
          <p className="text-base md:text-lg text-slate-400 font-light leading-relaxed">
            Stop losing potential clients to competitors with better search visibility. Book your free blueprint consultation today or send a quick message to get started.
          </p>
        </div>

        {/* Contact/CTA Split Block */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch max-w-6xl mx-auto mb-20">
          
          {/* Left Column: Direct Consultation Channels (5 columns) */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-8 bg-[#161F30] border border-slate-800 rounded-3xl p-6 md:p-8">
            <div className="space-y-6">
              <h3 className="text-lg md:text-xl font-bold text-white tracking-tight">
                Immediate Consultation
              </h3>
              <p className="text-xs md:text-sm text-slate-400 font-light leading-relaxed">
                Skip the forms if you prefer a direct chat. Connect directly via WhatsApp or email for immediate, client-focused attention.
              </p>

              {/* Instant Channel Triggers */}
              <div className="space-y-4 pt-2">
                
                {/* WhatsApp Button */}
                <button
                  onClick={handleWhatsAppDirect}
                  id="whatsapp-cta-btn"
                  className="w-full flex items-center justify-center space-x-3 py-4 px-6 rounded-xl bg-emerald-600 hover:bg-emerald-700 active:scale-[0.98] text-white font-bold text-sm md:text-base transition-all shadow-lg shadow-emerald-600/10 cursor-pointer"
                >
                  <MessageSquare className="w-5 h-5 shrink-0" />
                  <span>Start Live WhatsApp Chat</span>
                </button>

                {/* Email Direct Trigger */}
                <a
                  href="mailto:sinclairkamera@gmail.com?subject=Agency%20Website%20Consultation"
                  className="w-full flex items-center justify-center space-x-3 py-4 px-6 rounded-xl bg-slate-950 border border-slate-800 hover:border-slate-700 active:scale-[0.98] text-slate-300 hover:text-white font-semibold text-sm md:text-base transition-all cursor-pointer"
                >
                  <Mail className="w-5 h-5 shrink-0 text-cyan-400" />
                  <span>Mail: sinclairkamera@gmail.com</span>
                </a>
              </div>
            </div>

            {/* Direct Assurance Badges */}
            <div className="pt-6 border-t border-slate-950/80 space-y-3">
              <div className="flex items-center space-x-3 text-xs text-slate-400">
                <ShieldCheck className="w-4 h-4 text-cyan-400 shrink-0" />
                <span>NDA &amp; domain security handled standard</span>
              </div>
              <div className="flex items-center space-x-3 text-xs text-slate-400">
                <PhoneCall className="w-4 h-4 text-cyan-400 shrink-0" />
                <span>Response timeframe: &lt;2 hours</span>
              </div>
            </div>

          </div>

          {/* Right Column: Custom Booking Form (7 columns) */}
          <div className="lg:col-span-7 bg-[#161F30] border border-slate-800 rounded-3xl p-6 md:p-8 shadow-xl relative">
            {submitted ? (
              <div className="h-full flex flex-col items-center justify-center text-center p-4 space-y-4 animate-fade-in-up" id="form-success-container">
                <div className="p-4 bg-cyan-400/10 text-cyan-400 rounded-full border border-cyan-400/25">
                  <CheckCircle className="w-12 h-12" />
                </div>
                <h3 className="text-xl md:text-2xl font-bold text-white tracking-tight">
                  Consultation Request Logged!
                </h3>
                <p className="text-xs md:text-sm text-slate-300 max-w-sm leading-relaxed font-light">
                  Thank you, <span className="font-semibold text-white">{formData.name}</span>. Sinclair Kamera has received your blueprint scope request for <span className="font-semibold text-white">{formData.company || 'your project'}</span>.
                </p>
                <div className="p-3 bg-slate-950 border border-slate-850 rounded-xl text-left max-w-md">
                  <div className="text-[10px] font-bold text-cyan-400 uppercase tracking-wide mb-1 flex items-center gap-1">
                    <Info className="w-3.5 h-3.5" /> Next Steps
                  </div>
                  <p className="text-xs text-slate-400 font-light">
                    I will review your selected sector ({formData.industry}) and reach out directly with a custom digital outline in under 2 hours. Let's build something beautiful!
                  </p>
                </div>
                <button
                  onClick={() => setSubmitted(false)}
                  className="px-5 py-2.5 bg-slate-800 hover:bg-slate-700 text-xs font-bold text-slate-300 hover:text-white rounded-lg transition-all cursor-pointer"
                >
                  Send another inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4 md:space-y-5" id="consultation-form">
                <div className="flex items-center space-x-2 border-b border-slate-850 pb-3 mb-2">
                  <Briefcase className="w-4.5 h-4.5 text-cyan-400" />
                  <span className="text-sm font-bold text-white uppercase tracking-wider">Free Project Blueprint Booking</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Client Name */}
                  <div className="space-y-1">
                    <label className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Your Name *</label>
                    <input 
                      type="text" 
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="e.g. John Sibanda"
                      className="w-full bg-slate-950 border border-slate-800 focus:border-cyan-400/60 rounded-xl px-4 py-3 text-xs md:text-sm text-white focus:outline-none transition-all"
                    />
                  </div>

                  {/* Company Name */}
                  <div className="space-y-1">
                    <label className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Company / Organization *</label>
                    <input 
                      type="text" 
                      name="company"
                      required
                      value={formData.company}
                      onChange={handleChange}
                      placeholder="e.g. Zim Contractors Ltd."
                      className="w-full bg-slate-950 border border-slate-800 focus:border-cyan-400/60 rounded-xl px-4 py-3 text-xs md:text-sm text-white focus:outline-none transition-all"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Phone / WhatsApp */}
                  <div className="space-y-1">
                    <label className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">WhatsApp Phone *</label>
                    <input 
                      type="tel" 
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="e.g. +263 77 111 2222"
                      className="w-full bg-slate-950 border border-slate-800 focus:border-cyan-400/60 rounded-xl px-4 py-3 text-xs md:text-sm text-white focus:outline-none transition-all"
                    />
                  </div>

                  {/* Industry Select */}
                  <div className="space-y-1">
                    <label className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Industry Sector</label>
                    <select
                      name="industry"
                      value={formData.industry}
                      onChange={handleChange}
                      className="w-full bg-slate-950 border border-slate-800 focus:border-cyan-400/60 rounded-xl px-4 py-3 text-xs md:text-sm text-white focus:outline-none transition-all cursor-pointer"
                    >
                      <option value="construction">🏗️ Construction / Civil Engineering</option>
                      <option value="churches">⛪ Church / Faith Ministry</option>
                      <option value="retail">🛍️ Retail &amp; Local Services</option>
                      <option value="other">💼 Corporate / Other Business</option>
                    </select>
                  </div>
                </div>

                {/* Package Select */}
                <div className="space-y-1">
                  <label className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Intended Package</label>
                  <select
                    name="packageSelection"
                    value={formData.packageSelection}
                    onChange={handleChange}
                    className="w-full bg-slate-950 border border-slate-800 focus:border-cyan-400/60 rounded-xl px-4 py-3 text-xs md:text-sm text-white focus:outline-none transition-all cursor-pointer"
                  >
                    <option value="starter">Starter Presence ($80)</option>
                    <option value="essential">Essential Growth ($120)</option>
                    <option value="business">Business Professional ($180)</option>
                  </select>
                </div>

                {/* Message */}
                <div className="space-y-1">
                  <label className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Project Scope / Requirements</label>
                  <textarea 
                    name="message"
                    rows={3}
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell me briefly about what your company builds or does, and what domains you want to register..."
                    className="w-full bg-slate-950 border border-slate-800 focus:border-cyan-400/60 rounded-xl px-4 py-3 text-xs md:text-sm text-white focus:outline-none transition-all resize-none"
                  />
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  disabled={loading}
                  id="consultation-submit-btn"
                  className="w-full py-4 px-6 rounded-xl bg-gradient-to-r from-[#00D2FF] to-[#3B82F6] text-white font-bold hover:shadow-cyan-500/25 transition-all flex items-center justify-center space-x-2 cursor-pointer disabled:opacity-55"
                >
                  {loading ? (
                    <span className="text-xs font-mono">Securing Secure Session...</span>
                  ) : (
                    <>
                      <span>Secure Free Consultation Roadmap</span>
                      <Send className="w-4 h-4 ml-1.5" />
                    </>
                  )}
                </button>
              </form>
            )}
          </div>

        </div>

        {/* Global Footer Bottom */}
        <div className="pt-12 border-t border-slate-900 flex flex-col md:flex-row justify-between items-center gap-6 text-xs text-slate-500 font-light font-mono">
          
          <div className="space-y-1 text-center md:text-left">
            <div>
              © 2026 Sinclair Kamera. All Rights Reserved.
            </div>
            <div className="text-[10px] text-slate-600">
              Designed &amp; Hand-Coded in React with Vite &amp; Tailwind CSS v4.
            </div>
          </div>

          <div className="flex gap-4">
            <a href="#why-me" className="hover:text-cyan-400 transition-colors">Why Me</a>
            <div>•</div>
            <a href="#services" className="hover:text-cyan-400 transition-colors">Services</a>
            <div>•</div>
            <a href="#pricing" className="hover:text-cyan-400 transition-colors">Pricing</a>
            <div>•</div>
            <a href="#faq" className="hover:text-cyan-400 transition-colors">Support FAQ</a>
          </div>

          <div className="text-center md:text-right">
            <span className="text-[10px] bg-slate-900 text-cyan-400/80 px-2.5 py-1 rounded border border-slate-850">
              📍 Southern African Digital Territory
            </span>
          </div>

        </div>

      </div>
    </footer>
  );
}
