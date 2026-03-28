'use client';

import { useState, useEffect } from 'react';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { 
  Cpu, 
  Shield, 
  Zap, 
  Layers, 
  Code2, 
  ChevronRight,
  ArrowUpRight 
} from 'lucide-react';
import Image from 'next/image';

export default function Home() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return <div className="bg-white min-h-screen" />;

  const services = [
    { 
      title: "Cloud Scale", 
      icon: <Layers size={28} />, 
      desc: "Arsitektur microservices yang siap menangani jutaan request tanpa hambatan.",
      tag: "INFRASTRUCTURE" 
    },
    { 
      title: "Cyber Armor", 
      icon: <Shield size={28} />, 
      desc: "Proteksi data berlapis dengan audit keamanan berkala untuk integritas bisnis.",
      tag: "SECURITY" 
    },
    { 
      title: "Rapid Dev", 
      icon: <Code2 size={28} />, 
      desc: "Metodologi Agile dan RAD untuk peluncuran produk yang lebih cepat ke pasar.",
      tag: "DEVELOPMENT" 
    },
  ];

  return (
    <main className="min-h-screen bg-white text-ink selection:bg-electric-blue/10 overflow-x-hidden" suppressHydrationWarning>
      <Navbar />

      {/* --- HERO SECTION --- */}
      <section className="relative pt-40 pb-24 px-6 md:px-12">
        {/* Soft Blue Glow */}
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-electric-blue/5 rounded-full blur-[120px] -z-10" />
        
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-16">
          <div className="flex-1 space-y-12 animate-reveal">
            <div className="inline-flex items-center gap-3 bg-slate-50 border border-slate-200 px-4 py-2 rounded-full backdrop-blur-md">
              <Zap size={14} className="text-electric-blue fill-electric-blue" />
              <span className="text-[10px] font-black uppercase tracking-[0.4em] text-slate-800">
                Next-Gen Software House // 2026
              </span>
            </div>

            <h1 className="text-6xl lg:text-[7vw] font-black italic uppercase leading-[0.85] tracking-tighter text-gray-500">
              Engineering <br />
              <span className="text-gray-800 stroke-ink opacity-40">Digital</span> <br />
              <span className="text-electric-blue">Superiority.</span>
            </h1>

            <p className="text-lg md:text-xl text-slate-500 font-medium leading-relaxed max-w-xl uppercase italic tracking-tight">
              Kami membangun infrastruktur digital berperforma tinggi yang mendorong efisiensi bisnis secara signifikan.
            </p>

            <div className="flex flex-col sm:flex-row gap-6">
              <button className="bg-electric-blue text-white px-10 py-5 rounded-full font-black text-xs uppercase tracking-[0.3em] hover:brightness-110 transition-all shadow-xl shadow-electric-blue/20">
                Start Collaboration
              </button>
              <button className="bg-white text-ink border border-slate-200 px-10 py-5 rounded-full font-black text-xs uppercase tracking-[0.3em] hover:bg-slate-50 transition-all">
                View Artifacts
              </button>
            </div>
          </div>

          {/* Hero Image (C1) */}
          <div className="flex-1 relative animate-reveal [animation-delay:200ms]">
            <div className="relative z-10 w-full aspect-[4/5] bg-slate-100 rounded-[4rem] overflow-hidden border border-slate-200 shadow-2xl shadow-slate-200/50">
               <Image 
                 src="/assets/image/c3.jpg" 
                 alt="Core Labs Project"
                 fill 
                 className="object-cover grayscale hover:grayscale-0 transition-all duration-1000"
                 priority
               />
               <div className="absolute inset-0 bg-gradient-to-t from-white/40 via-transparent to-transparent z-10" />
            </div>

            {/* Floating Badge */}
            <div className="absolute -bottom-8 -right-8 z-20 bg-white p-8 rounded-[2.5rem] shadow-2xl flex items-center gap-5 border border-slate-100">
              <div className="bg-electric-blue/10 p-4 rounded-2xl text-electric-blue">
                 <Cpu size={28} />
              </div>
              <div className="text-left">
                <p className="font-black italic text-ink uppercase tracking-tighter leading-none">Enterprise Core</p>
                <p className="text-[8px] text-slate-400 font-black uppercase tracking-widest mt-1">Certified Architecture</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- SERVICES SECTION (OFF-WHITE) --- */}
      <section id="services" className="py-32 px-6 md:px-12 bg-slate-50 rounded-[4rem] md:rounded-[7rem] border-y border-slate-100">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-end mb-24 gap-8">
          <div className="space-y-4">
            <h2 className="text-electric-blue font-black text-xs tracking-[0.5em] uppercase italic">Expertise.</h2>
            <h3 className="text-5xl lg:text-7xl font-black italic uppercase tracking-tighter leading-none text-ink">Engineering <br /> Efficiency.</h3>
          </div>
        </div>

        <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-6">
          {services.map((item, i) => (
            <div key={i} className="group p-12 bg-white border border-slate-100 rounded-[3.5rem] hover:border-electric-blue/20 hover:shadow-2xl hover:shadow-slate-200 transition-all duration-700">
              <div className="w-16 h-16 bg-slate-50 rounded-2xl flex items-center justify-center text-electric-blue mb-10 shadow-sm group-hover:bg-electric-blue group-hover:text-white transition-all">
                {item.icon}
              </div>
              <span className="text-[10px] font-black text-electric-blue tracking-widest block mb-2">{item.tag}</span>
              <h4 className="text-3xl font-black italic uppercase mb-6 tracking-tighter text-ink">{item.title}</h4>
              <p className="text-sm font-bold text-slate-400 leading-relaxed uppercase mb-12">
                {item.desc}
              </p>
              <div className="flex items-center gap-2 text-electric-blue font-black text-[10px] uppercase tracking-widest group-hover:gap-4 transition-all">
                Explore Project <ChevronRight size={14} />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* --- PORTFOLIO SECTION (C2, C3) --- */}
      <section id="works" className="py-32 px-6 md:px-12 bg-white">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
          <div className="grid grid-cols-2 gap-6">
            <div className="aspect-square rounded-[3.5rem] overflow-hidden border border-slate-100 group relative shadow-inner bg-slate-50">
              <Image src="/assets/image/c2.jpg" alt="Project 2" fill className="object-cover grayscale group-hover:grayscale-0 transition-all duration-700" />
            </div>
            <div className="aspect-[4/5] rounded-[3.5rem] overflow-hidden border border-slate-100 mt-12 group relative shadow-inner bg-slate-50">
              <Image src="/assets/image/c1.jpg" alt="Project 3" fill className="object-cover grayscale group-hover:grayscale-0 transition-all duration-700" />
            </div>
          </div>

          <div className="space-y-10 lg:pl-10">
            <h2 className="text-5xl lg:text-7xl font-black italic uppercase tracking-tighter leading-tight text-ink">
              Artifacts <br /> <span className="text-electric-blue">Collection.</span>
            </h2>
            <div className="space-y-6">
              {[
                "Penerapan Clean Code untuk skalabilitas.",
                "Optimasi SEO dan performa tingkat tinggi.",
                "Keamanan data standar enkripsi perbankan."
              ].map((text, i) => (
                <div key={i} className="flex items-center gap-4 group">
                  <div className="w-8 h-8 rounded-full border border-slate-200 flex items-center justify-center text-[10px] font-bold group-hover:bg-electric-blue group-hover:border-electric-blue group-hover:text-white transition-all">
                    {i+1}
                  </div>
                  <p className="text-slate-400 font-bold uppercase tracking-tight group-hover:text-ink transition-colors">{text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* --- CTA SECTION --- */}
      <section className="px-6 pb-32">
        <div className="max-w-7xl mx-auto bg-electric-blue rounded-[4rem] p-16 lg:p-32 text-center text-white relative overflow-hidden shadow-2xl shadow-electric-blue/30">
          <div className="absolute inset-0 flex items-center justify-center opacity-10 pointer-events-none">
             <span className="text-[20vw] font-black italic uppercase stroke-white">CORE</span>
          </div>
          <div className="relative z-10 space-y-12">
            <h2 className="text-5xl lg:text-[7vw] font-black italic leading-[0.8] tracking-tighter uppercase">Build Your <br /> Evolution.</h2>
            <button className="bg-white text-electric-blue px-14 py-6 rounded-full font-black text-xs uppercase tracking-[0.4em] hover:bg-ink hover:text-white transition-all shadow-xl">
              Get Started Now
            </button>
          </div>
        </div>
      </section>

      <Footer />

      <style jsx>{`
        .stroke-ink {
          -webkit-text-stroke: 1.5px rgba(15, 23, 42, 0.1);
        }
        .stroke-white {
          -webkit-text-stroke: 1.5px rgba(255, 255, 255, 0.3);
        }
      `}</style>
    </main>
  );
}