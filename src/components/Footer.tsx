import { MapPin, ArrowUpRight } from 'lucide-react';
import { FaTwitter, FaInstagram, FaLinkedin } from "react-icons/fa";
import Link from 'next/link';

export const Footer = () => {
  return (
    <footer className="bg-white pt-32 pb-12 border-t border-slate-100">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 mb-24">
          
          {/* Brand & Mission */}
          <div className="space-y-10">
            <h2 className="text-5xl font-black italic uppercase tracking-tighter leading-none text-gray-600">
              Building <br /> Digital <span className="text-electric-blue">Legacy.</span>
            </h2>
            <p className="max-w-md text-slate-400 text-lg font-medium leading-relaxed uppercase italic">
              Partner teknologi strategis untuk perusahaan yang memprioritaskan inovasi, keamanan, dan skala.
            </p>
            <div className="flex gap-6">
              <FaLinkedin className="text-slate-300 hover:text-electric-blue cursor-pointer transition-all text-xl" />
              <FaInstagram className="text-slate-300 hover:text-electric-blue cursor-pointer transition-all text-xl" />
              <FaTwitter className="text-slate-300 hover:text-electric-blue cursor-pointer transition-all text-xl" />
            </div>
          </div>

          {/* Contact & Info */}
          <div className="grid grid-cols-2 gap-10">
            <div className="space-y-6">
              <h4 className="text-[10px] font-black uppercase tracking-[0.4em] text-electric-blue">Headquarters</h4>
              <p className="text-sm font-bold text-slate-500 leading-loose uppercase">
                Level 24, One Pacific Place<br />
                SCBD Jakarta, Indonesia
              </p>
            </div>
            <div className="space-y-6">
              <h4 className="text-[10px] font-black uppercase tracking-[0.4em] text-electric-blue">Say Hello</h4>
              <div className="space-y-2">
                <p className="text-lg font-black italic text-ink group flex items-center gap-2 cursor-pointer">
                  hello@corelabs.io <ArrowUpRight size={14} className="text-electric-blue" />
                </p>
                <p className="text-lg font-black italic text-ink">+62 21 555 0192</p>
              </div>
            </div>
          </div>
        </div>

        {/* Legal Bar */}
        <div className="pt-12 border-t border-slate-100 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-[9px] font-black uppercase tracking-[0.5em] text-slate-300">
            © 2026 CORE LABS TECHNOLOGY GROUP. ALL RIGHTS RESERVED.
          </p>
          <div className="flex gap-8 text-[9px] font-black uppercase tracking-widest text-slate-400">
            <span className="hover:text-electric-blue cursor-pointer transition-colors">Privacy Policy</span>
            <span className="hover:text-electric-blue cursor-pointer transition-colors">Terms of Service</span>
            <span className="flex items-center gap-2"> 
              <MapPin size={10} className="text-electric-blue"/> 
              <span className="text-slate-300">SG-Node: ACTIVE</span>
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};