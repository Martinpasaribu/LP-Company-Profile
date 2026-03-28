'use client';

import { useState, useEffect } from 'react';
import { Menu, X, ArrowRight } from 'lucide-react';
import Link from 'next/link';

export const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  if (!mounted) return null;

  const navLinks = [
    { name: 'Services', href: '/services' },
    { name: 'Works', href: '/works' },
    { name: 'About', href: '/about' },
  ];

  return (
    <nav className={`fixed top-0 w-full z-[100] transition-all duration-500 ${isScrolled ? 'py-4' : 'py-8'}`}>
      <div className={`mx-auto max-w-7xl px-6 md:px-12 flex items-center justify-between transition-all duration-500 ${
        isScrolled 
        ? 'bg-white/70 backdrop-blur-xl py-4 px-8 rounded-full border border-slate-200 shadow-lg shadow-slate-200/50' 
        : ''
      }`}>
        
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 group">
          <div className="w-8 h-8 bg-electric-blue rounded-lg flex items-center justify-center rotate-3 group-hover:rotate-12 transition-transform shadow-lg shadow-electric-blue/20">
            <span className="font-black text-white text-xs italic">C</span>
          </div>
          <span className="text-xl font-black italic uppercase tracking-tighter text-gray-800">
            CORE<span className="text-electric-blue">PORATE.</span>
          </span>
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-12">
          {navLinks.map((link) => (
            <Link key={link.name} href={link.href} className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-400 hover:text-electric-blue transition-colors">
              {link.name}
            </Link>
          ))}
          <button className="bg-ink text-white px-6 py-3 rounded-full font-black text-[9px] uppercase tracking-widest bg-electric-blue transition-all flex items-center gap-2 group shadow-xl shadow-slate-200">
            Contact Us <ArrowRight size={12} className="group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        {/* Mobile Toggle */}
        <button onClick={() => setIsOpen(true)} className="md:hidden text-ink">
          <Menu size={24} />
        </button>
      </div>

      {/* Mobile Menu Overlay (Light) */}
      <div className={`fixed inset-0 bg-white z-[110] transition-transform duration-700 flex flex-col p-12 ${isOpen ? 'translate-y-0' : '-translate-y-full'}`}>
        <div className="flex justify-between items-center mb-20">
            <span className="font-black italic text-2xl tracking-tighter text-ink">CORE.</span>
            <button onClick={() => setIsOpen(false)} className="text-ink"><X size={32} /></button>
        </div>
        <div className="flex flex-col gap-8">
            {navLinks.map((link) => (
                <Link key={link.name} href={link.href} onClick={() => setIsOpen(false)} className="text-5xl font-black italic uppercase tracking-tighter text-slate-200 hover:text-electric-blue transition-colors">
                    {link.name}
                </Link>
            ))}
        </div>
      </div>
    </nav>
  );
};