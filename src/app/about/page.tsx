'use client';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';

export default function AboutPage() {
  return (
    <main className="bg-white text-ink pt-40">
      <Navbar />
      <div className="max-w-7xl mx-auto px-6 md:px-12 pb-32">
        <div className="grid lg:grid-cols-2 gap-20 items-center mb-40">
          <h1 className="text-6xl md:text-8xl font-black italic uppercase tracking-tighter leading-none">
            We Build <br /> <span className="text-electric-blue text-transparent stroke-ink opacity-40">Superior</span> <br /> Systems.
          </h1>
          <div className="space-y-8">
            <p className="text-xl font-bold uppercase italic leading-snug">
              Core Labs adalah studio engineering yang berfokus pada performance optimization, skalabilitas sistem, dan keamanan data.
            </p>
            <p className="text-slate-400 font-medium leading-relaxed">
              Didirikan pada 2025, kami membantu bisnis bertransformasi melalui penerapan Clean Code dan metodologi Agile. Kami percaya bahwa teknologi bukan hanya alat, melainkan fondasi dari pertumbuhan bisnis yang signifikan.
            </p>
          </div>
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 py-20 border-y border-slate-100">
          {[
            { label: "Projects Completed", value: "120+" },
            { label: "Active Nodes", value: "48" },
            { label: "Lines of Code", value: "4M+" },
            { label: "Satisfaction", value: "100%" },
          ].map((stat, i) => (
            <div key={i} className="text-center md:text-left">
              <p className="text-4xl font-black italic text-ink tracking-tighter mb-2">{stat.value}</p>
              <p className="text-[9px] font-black uppercase tracking-[0.3em] text-slate-300">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
      <Footer />
    </main>
  );
}