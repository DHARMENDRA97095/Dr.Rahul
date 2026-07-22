import React from 'react';
import { 
  Stethoscope, 
  ShieldCheck, 
  Award, 
  Users, 
  Heart, 
  Globe, 
  CheckCircle2, 
  Building2,
  Milk,
  Dog,
  PhoneCall,
  Sparkles
} from 'lucide-react';

export default function AboutPage({ setActivePage, onOpenBooking }) {
  return (
    <div className="space-y-16 py-8 max-w-7xl mx-auto px-4 sm:px-6">
      
      {/* Hero Header */}
      <div className="text-center space-y-4 max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-2 bg-emerald-100 text-emerald-800 text-xs font-bold px-3 py-1 rounded-full border border-emerald-200">
          <Sparkles className="w-4 h-4 text-emerald-600" />
          About Dr. RAHUL YADAV JI
        </div>

        <h1 className="text-4xl sm:text-5xl font-black text-slate-900 tracking-tight font-outfit">
          Pioneering <span className="text-emerald-600">Digital Veterinary Care</span> for India's Livestock & Pets
        </h1>

        <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
          Dr. RAHUL YADAV JI is India's premier exclusive video consultation platform connecting cattle farmers and pet parents with certified veterinary doctors anytime, anywhere.
        </p>
      </div>

      {/* Main Story & Image Section */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        
        <div className="lg:col-span-6 relative">
          <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white">
            <img 
              src="https://images.unsplash.com/photo-1546445317-29f4545e9d53?auto=format&fit=crop&q=80&w=1000" 
              alt="Veterinary Doctor with Cow" 
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent flex items-end p-6">
              <div className="text-white space-y-1">
                <span className="bg-emerald-500 text-slate-950 text-xs font-black px-2.5 py-0.5 rounded-full uppercase">
                  Field & Virtual Care
                </span>
                <h4 className="text-lg font-bold">Empowering Rural Farmers & Urban Pet Parents</h4>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-6 space-y-5">
          <h2 className="text-3xl font-extrabold text-slate-900">
            Our Mission & Legacy
          </h2>

          <p className="text-slate-600 leading-relaxed text-sm">
            <strong>Dr. RAHUL YADAV JI</strong> was established to solve the critical shortage of specialist veterinary advice in rural and semi-urban India. For dairy farmers with cows and buffaloes, transporting a sick animal to a distant clinic is often dangerous, expensive, and stressful.
          </p>

          <p className="text-slate-600 leading-relaxed text-sm">
            By building a personalized <strong>Virtual Clinic</strong> platform for veterinary doctors, we enable doctors to extend their reach to remote villages while giving urban dog and cat owners rapid 24/7 access to specialist advice.
          </p>

          <div className="bg-slate-50 border border-slate-200 rounded-2xl p-5 space-y-3">
            <h4 className="font-bold text-slate-900 text-sm flex items-center gap-2">
              <Building2 className="w-4 h-4 text-emerald-600" />
              Backed by Tertiary Care Pvt. Ltd.
            </h4>
            <p className="text-xs text-slate-600 leading-relaxed">
              Following the widespread success of <strong>DrtoP Online</strong> in modern medicine, Tertiary Care Pvt. Ltd. launched <strong>Dr. RAHUL YADAV JI</strong> to revolutionize animal healthcare and livestock yield management across India.
            </p>
          </div>
        </div>

      </div>

      {/* Impact Statistics */}
      <div className="bg-slate-900 text-white rounded-3xl p-8 sm:p-10 grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
        <div className="space-y-1">
          <p className="text-4xl font-black text-emerald-400 font-outfit">50,000+</p>
          <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Tele-Consultations</p>
        </div>
        <div className="space-y-1">
          <p className="text-4xl font-black text-amber-400 font-outfit">250+</p>
          <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Certified Vet Doctors</p>
        </div>
        <div className="space-y-1">
          <p className="text-4xl font-black text-teal-400 font-outfit">1,200+</p>
          <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Dairy Farms Served</p>
        </div>
        <div className="space-y-1">
          <p className="text-4xl font-black text-rose-400 font-outfit">4.9 / 5</p>
          <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Overall User Rating</p>
        </div>
      </div>

      {/* Core Values */}
      <div className="space-y-8">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="text-xs font-extrabold uppercase tracking-widest text-emerald-700">Guiding Pillars</span>
          <h2 className="text-3xl font-extrabold text-slate-900">What Drives Dr. RAHUL YADAV JI</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="glass-card p-6 rounded-2xl border border-slate-200 space-y-3">
            <div className="w-12 h-12 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold">
              <Heart className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-slate-900">Compassionate Care</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Every animal, whether a high-yield dairy cow or a newborn puppy, deserves gentle, timely, and scientific medical attention.
            </p>
          </div>

          <div className="glass-card p-6 rounded-2xl border border-slate-200 space-y-3">
            <div className="w-12 h-12 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center font-bold">
              <Globe className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-slate-900">Rural Access</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Bringing specialized veterinary guidance directly to farmers in remote villages who previously lacked access to specialist vets.
            </p>
          </div>

          <div className="glass-card p-6 rounded-2xl border border-slate-200 space-y-3">
            <div className="w-12 h-12 rounded-xl bg-teal-100 text-teal-700 flex items-center justify-center font-bold">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-slate-900">Strict Quality & Verification</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              All veterinary doctors on our platform are verified by State Veterinary Councils with accredited B.V.Sc and M.V.Sc degrees.
            </p>
          </div>
        </div>
      </div>

    </div>
  );
}
