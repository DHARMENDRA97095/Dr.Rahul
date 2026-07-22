import React, { useState } from 'react';
import { 
  Stethoscope, 
  Phone, 
  Video, 
  Menu, 
  X, 
  ChevronRight
} from 'lucide-react';

export default function Navbar({ activePage, setActivePage, onOpenBooking }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About Us' },
    { id: 'services', label: 'Services & Care' },
    { id: 'blog', label: 'Animal Health Blog' },
    { id: 'contact', label: 'Contact & Support' },
  ];

  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-slate-200/80 shadow-sm transition-all">
      {/* Top Banner Ticker for Emergency & Contact */}
      <div className="bg-slate-900 text-white text-xs py-1.5 px-4">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
          <div className="flex items-center gap-2 font-medium">
            <span className="inline-flex items-center gap-1.5 bg-emerald-500/20 text-emerald-300 px-2 py-0.5 rounded-full border border-emerald-500/30">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
              24/7 Live Vet Doctors Available
            </span>
            <span className="hidden md:inline text-slate-400">|</span>
            <span className="hidden md:inline text-slate-300">Serving Cattle Farmers & Pet Parents Across India</span>
          </div>

          <div className="flex items-center gap-4">
            <a 
              href="tel:+917321022622" 
              className="flex items-center gap-1.5 text-emerald-400 hover:text-emerald-300 font-bold transition"
            >
              <Phone className="w-3.5 h-3.5" />
              Contact: +91-73210 22622
            </a>
            <span className="text-slate-600">|</span>
            <button 
              onClick={() => setActivePage('contact')} 
              className="hover:text-emerald-300 text-slate-300 transition"
            >
              Emergency Vet Support
            </button>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Brand Logo */}
          <div 
            onClick={() => setActivePage('home')}
            className="flex items-center gap-3 cursor-pointer group"
          >
            <div className="relative">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-emerald-600 to-teal-500 flex items-center justify-center text-white shadow-lg shadow-emerald-500/25 group-hover:scale-105 transition-transform">
                <Stethoscope className="w-7 h-7" />
              </div>
              <span className="absolute -bottom-1 -right-1 bg-amber-400 text-slate-950 font-black text-[10px] px-1.5 py-0.5 rounded-full uppercase tracking-wider">
                VET
              </span>
            </div>

            <div>
              <div className="flex items-center gap-1.5">
                <span className="text-2xl font-extrabold tracking-tight text-slate-900 font-outfit">
                  Dr.<span className="text-emerald-600"> RAHUL</span>
                </span>
                <span className="bg-emerald-100 text-emerald-800 text-[11px] font-bold px-2 py-0.5 rounded-full border border-emerald-200">
                  Online
                </span>
              </div>
              <p className="text-xs font-medium text-slate-500 -mt-0.5">
                Cattle, Dogs & Livestock Healthcare
              </p>
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-1 bg-slate-100/80 p-1.5 rounded-2xl border border-slate-200/60">
            {navLinks.map((link) => {
              const isActive = activePage === link.id;
              return (
                <button
                  key={link.id}
                  onClick={() => setActivePage(link.id)}
                  className={`px-4 py-2 text-sm font-semibold rounded-xl transition-all ${
                    isActive 
                      ? 'bg-white text-emerald-700 shadow-sm font-bold' 
                      : 'text-slate-600 hover:text-slate-900 hover:bg-white/50'
                  }`}
                >
                  {link.label}
                </button>
              );
            })}
          </nav>

          {/* Action CTAs */}
          <div className="hidden sm:flex items-center gap-3">
            <button
              onClick={onOpenBooking}
              className="relative inline-flex items-center gap-2 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white text-sm font-bold px-5 py-2.5 rounded-xl shadow-lg shadow-emerald-600/25 hover:shadow-emerald-600/35 transition-all transform active:scale-95 cursor-pointer"
            >
              <Video className="w-4 h-4" />
              Book Vet Video Consult
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-300 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-400"></span>
              </span>
            </button>
          </div>

          {/* Mobile Hamburger Toggle */}
          <div className="lg:hidden flex items-center gap-2">
            <button
              onClick={onOpenBooking}
              className="bg-emerald-600 text-white p-2 rounded-xl text-xs font-bold flex items-center gap-1"
            >
              <Video className="w-4 h-4" />
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2.5 rounded-xl text-slate-600 hover:text-slate-900 hover:bg-slate-100 focus:outline-none"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-slate-200 bg-white/95 backdrop-blur-xl px-4 pt-3 pb-6 space-y-3">
          <div className="space-y-1">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => {
                  setActivePage(link.id);
                  setMobileMenuOpen(false);
                }}
                className={`w-full text-left px-4 py-3 text-base font-semibold rounded-xl flex items-center justify-between ${
                  activePage === link.id
                    ? 'bg-emerald-50 text-emerald-700 font-bold border border-emerald-100'
                    : 'text-slate-700 hover:bg-slate-50'
                }`}
              >
                {link.label}
                <ChevronRight className="w-4 h-4 text-slate-400" />
              </button>
            ))}
          </div>

          <div className="pt-2 space-y-2">
            <button
              onClick={() => {
                onOpenBooking();
                setMobileMenuOpen(false);
              }}
              className="w-full flex items-center justify-center gap-2 bg-emerald-600 text-white font-bold py-3 px-4 rounded-xl shadow-md"
            >
              <Video className="w-5 h-5" />
              Book Vet Video Consultation
            </button>

            <a
              href="tel:+917321022622"
              className="w-full flex items-center justify-center gap-2 bg-slate-900 text-emerald-400 font-bold py-3 px-4 rounded-xl"
            >
              <Phone className="w-4 h-4" />
              Call Helpline: +91-73210 22622
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
