'use client';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import Image from 'next/image';

export default function WorksPage() {
  const projects = [
    { id: "01", title: "The Folk Project", cat: "Booking Ecosystem", img: "/assets/image/c3.jpg" },
    { id: "02", title: "Fintech Core", cat: "Financial Dashboard", img: "/assets/image/c2.jpg" },
    { id: "03", title: "Smart Cashier", cat: "POS System", img: "/assets/image/c1.jpg" },
  ];

  return (
    <main className="bg-white text-ink pt-40">
      <Navbar />
      <div className="max-w-7xl mx-auto px-6 md:px-12 pb-32">
        <div className="flex flex-col md:flex-row justify-between items-end mb-24 gap-8">
          <h1 className="text-6xl md:text-8xl font-black italic uppercase tracking-tighter">
            Selected <br /> <span className="text-transparent stroke-ink opacity-40">Artifacts.</span>
          </h1>
          <p className="max-w-xs text-slate-400 font-black uppercase text-[10px] tracking-widest italic leading-tight">
            "Every line of code is a step towards digital legacy."
          </p>
        </div>

        <div className="space-y-32">
          {projects.map((p, i) => (
            <div key={i} className="group cursor-pointer">
              <div className="relative aspect-[16/7] w-full rounded-[4rem] overflow-hidden bg-slate-50 border border-slate-100 shadow-2xl">
                <Image src={p.img} alt={p.title} fill className="object-cover grayscale group-hover:grayscale-0 transition-all duration-1000 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-white/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
              <div className="mt-8 flex justify-between items-start px-8">
                <div>
                  <span className="text-electric-blue font-black text-[10px] tracking-[0.4em] mb-2 block">{p.cat}</span>
                  <h3 className="text-4xl font-black italic uppercase tracking-tighter">{p.title}</h3>
                </div>
                <span className="text-slate-100 font-black text-7xl italic leading-none">{p.id}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
      <Footer />
    </main>
  );
}