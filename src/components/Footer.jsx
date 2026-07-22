import React from 'react';
import { 
  Stethoscope, 
  Phone, 
  Mail, 
  ShieldCheck, 
  CheckCircle2, 
  ArrowRight
} from 'lucide-react';

export default function Footer({ setActivePage, onOpenBooking }) {
  return (
    <footer className="bg-slate-950 text-slate-300 pt-16 pb-8 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-slate-800">
          
          {/* Brand Col */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-600 flex items-center justify-center text-white shadow-lg">
                <Stethoscope className="w-6 h-6" />
              </div>
              <span className="text-2xl font-black text-white tracking-tight">
                Dr.<span className="text-emerald-400"> RAHUL</span> YADAV JI
              </span>
            </div>
            
            <p className="text-slate-400 text-sm leading-relaxed max-w-md">
              India's pioneer virtual veterinary care platform connecting cattle farmers and pet parents with certified veterinary doctors. Expert video consultations for cows, dogs, cats, goats, and poultry — anytime, anywhere.
            </p>

            <div className="flex items-center gap-3 pt-2">
              <div className="flex items-center gap-2 text-xs bg-slate-900 border border-slate-800 text-emerald-400 px-3 py-1.5 rounded-lg">
                <ShieldCheck className="w-4 h-4" />
                100% Certified Vet Doctors
              </div>
              <div className="flex items-center gap-2 text-xs bg-slate-900 border border-slate-800 text-amber-400 px-3 py-1.5 rounded-lg">
                <CheckCircle2 className="w-4 h-4" />
                Digital E-Prescription
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold text-base mb-4 tracking-wide">Quick Links</h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <button onClick={() => setActivePage('home')} className="hover:text-emerald-400 transition flex items-center gap-1.5">
                  <ArrowRight className="w-3.5 h-3.5 text-emerald-500" /> Home
                </button>
              </li>
              <li>
                <button onClick={() => setActivePage('about')} className="hover:text-emerald-400 transition flex items-center gap-1.5">
                  <ArrowRight className="w-3.5 h-3.5 text-emerald-500" /> About Us
                </button>
              </li>
              <li>
                <button onClick={() => setActivePage('services')} className="hover:text-emerald-400 transition flex items-center gap-1.5">
                  <ArrowRight className="w-3.5 h-3.5 text-emerald-500" /> Our Services
                </button>
              </li>
              <li>
                <button onClick={() => setActivePage('blog')} className="hover:text-emerald-400 transition flex items-center gap-1.5">
                  <ArrowRight className="w-3.5 h-3.5 text-emerald-500" /> Animal Health Blog
                </button>
              </li>
              <li>
                <button onClick={() => setActivePage('contact')} className="hover:text-emerald-400 transition flex items-center gap-1.5">
                  <ArrowRight className="w-3.5 h-3.5 text-emerald-500" /> Contact Support
                </button>
              </li>
            </ul>
          </div>

          {/* Animals Covered */}
          <div>
            <h4 className="text-white font-bold text-base mb-4 tracking-wide">Animals Cared For</h4>
            <ul className="space-y-2.5 text-sm text-slate-400">
              <li className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-500"></span> Dairy Cows & Buffaloes
              </li>
              <li className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-amber-500"></span> Dogs & Puppies
              </li>
              <li className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-teal-500"></span> Cats & Kittens
              </li>
              <li className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-purple-500"></span> Goats & Sheep
              </li>
              <li className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-rose-500"></span> Poultry & Backyard Birds
              </li>
            </ul>
          </div>

          {/* Emergency Helpline */}
          <div>
            <h4 className="text-white font-bold text-base mb-4 tracking-wide">Emergency Support</h4>
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 space-y-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs text-slate-400">Doctor Support Hotline</p>
                  <a href="tel:+917321022622" className="text-emerald-400 font-extrabold text-base hover:underline">
                    +91 73210 22622
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-3 pt-2 border-t border-slate-800">
                <Mail className="w-4 h-4 text-slate-400 shrink-0" />
                <span className="text-xs text-slate-300">support@drrahulyadavji.in</span>
              </div>

              <button
                onClick={onOpenBooking}
                className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-2 px-3 rounded-xl text-xs flex items-center justify-center gap-1.5 transition"
              >
                Instant Video Booking
              </button>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} Dr. RAHUL YADAV JI. All rights reserved || DHARMENDAR KUMAR PRAJAPATI</p>
          <div className="flex items-center gap-6">
            <span className="hover:text-slate-400 cursor-pointer">Privacy Policy</span>
            <span className="hover:text-slate-400 cursor-pointer">Terms of Service</span>
            <span className="hover:text-slate-400 cursor-pointer">Doctor Portal Sign-in</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
