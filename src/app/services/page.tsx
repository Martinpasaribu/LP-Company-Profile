'use client';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { Layers, Shield, Zap, Code2, Globe, Cpu, ArrowRight } from 'lucide-react';

export default function ServicesPage() {
  const fullServices = [
    { title: "Cloud Infrastructure", icon: <Layers />, desc: "High-availability server architectures using Docker & Kubernetes.", tag: "SCALABILITY" },
    { title: "Cyber Security", icon: <Shield />, desc: "End-to-end encryption and penetration testing for enterprise data.", tag: "PROTECTION" },
    { title: "Custom Software", icon: <Code2 />, desc: "Tailored solutions built with Next.js, NestJS, and Go.", tag: "ENGINEERING" },
    { title: "AI Integration", icon: <Zap />, desc: "Implementing LLMs and machine learning to automate business workflows.", tag: "INNOVATION" },
    { title: "Global Network", icon: <Globe />, desc: "CDN optimization and edge computing for worldwide low-latency.", tag: "PERFORMANCE" },
    { title: "Core Systems", icon: <Cpu />, desc: "Deep-level system integration for banking and POS applications.", tag: "STABILITY" },
  ];

  return (
    <main className="bg-white text-ink pt-40">
      <Navbar />
      <div className="max-w-7xl mx-auto px-6 md:px-12 pb-32">
        <h1 className="text-6xl md:text-8xl font-black italic uppercase tracking-tighter mb-12">
          Technical <br /> <span className="text-electric-blue">Capabilities.</span>
        </h1>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {fullServices.map((s, i) => (
            <div key={i} className="p-12 border border-slate-100 rounded-[3rem] hover:shadow-2xl hover:shadow-slate-200 transition-all group">
              <div className="text-electric-blue mb-8 group-hover:scale-110 transition-transform">{s.icon}</div>
              <span className="text-[10px] font-black tracking-[0.3em] text-slate-300 block mb-2">{s.tag}</span>
              <h3 className="text-3xl font-black italic uppercase mb-4 tracking-tighter">{s.title}</h3>
              <p className="text-slate-400 font-bold uppercase text-xs leading-relaxed mb-8">{s.desc}</p>
              <ArrowRight className="text-slate-200 group-hover:text-electric-blue group-hover:translate-x-2 transition-all" />
            </div>
          ))}
        </div>
      </div>
      <Footer />
    </main>
  );
}