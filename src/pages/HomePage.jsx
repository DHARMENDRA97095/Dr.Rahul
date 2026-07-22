import React, { useState } from 'react';
import AnimalSelector from '../components/AnimalSelector';
import SymptomChecker from '../components/SymptomChecker';
import DoctorCard from '../components/DoctorCard';
import { doctorsData } from '../data/doctorsData';
import { servicesData } from '../data/servicesData';

// 1. इमेज को यहाँ Import किया गया है (Fix for Vite / Vercel Build)
import rahulImg from '../assets/rahul.png';

import { 
  Video, 
  PhoneCall, 
  ShieldCheck, 
  Sparkles, 
  Stethoscope, 
  Award, 
  CheckCircle2, 
  ArrowRight,
  Clock,
  Milk,
  MessageCircle
} from 'lucide-react';

export default function HomePage({ setActivePage, onOpenBooking, onSimulateVideoCall }) {
  const [selectedAnimal, setSelectedAnimal] = useState('All');

  const filteredDoctors = selectedAnimal === 'All' 
    ? doctorsData 
    : doctorsData.filter(d => d.animalCategory === selectedAnimal || d.animalCategory === 'All');

  const filteredServices = selectedAnimal === 'All'
    ? servicesData
    : servicesData.filter(s => s.category === selectedAnimal || s.category === 'General');

  return (
    <div className="space-y-16 pb-16">
      
      {/* HERO SECTION */}
      <section className="relative min-h-[620px] rounded-3xl bg-hero-gradient text-white p-6 sm:p-12 overflow-hidden shadow-2xl flex flex-col justify-center my-4 mx-2 sm:mx-0">
        
        {/* Ambient Glow Orbs */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-500/20 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-teal-500/15 rounded-full blur-3xl pointer-events-none"></div>

        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-center relative z-10">
          
          {/* Left Content */}
          <div className="lg:col-span-7 space-y-6">
            
            <div className="inline-flex items-center gap-2 bg-emerald-500/20 border border-emerald-400/30 text-emerald-300 text-xs font-black px-4 py-1.5 rounded-full backdrop-blur-md">
              <Sparkles className="w-4 h-4 text-emerald-400" />
              India's #1 Tele-Veterinary Platform for Cows, Dogs & Animals
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white leading-tight tracking-tight font-outfit">
              Consult a <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-300">Vet Doctor</span> Anytime, Anywhere.
            </h1>

            <p className="text-slate-300 text-base sm:text-lg max-w-2xl leading-relaxed font-normal">
              Instant video consultations with experienced veterinary doctors for <strong className="text-white">Dairy Cows, Dogs, Cats, Goats & Poultry</strong>. Avoid stressful travel for your livestock & pets while getting expert digital prescriptions.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
              <button
                onClick={() => onOpenBooking()}
                className="bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-slate-950 font-black px-8 py-4 rounded-2xl shadow-xl shadow-emerald-500/25 hover:shadow-emerald-500/40 transition-all flex items-center justify-center gap-3 text-base transform active:scale-95 cursor-pointer"
              >
                <Video className="w-5 h-5" />
                Book Video Consultation Now
              </button>

              <a
                href="https://wa.me/917321022622?text=Hello%20Dr%20RAHUL%20%YADAV%20%ji%20%!%20I%20want%20to%20consult%20a%20veterinary%20doctor."
                target="_blank"
                rel="noopener noreferrer"
                className="bg-slate-900/90 hover:bg-slate-900 border border-emerald-500/40 text-white font-extrabold px-6 py-4 rounded-2xl transition flex items-center justify-center gap-3 text-sm shadow-md"
              >
                <MessageCircle className="w-5 h-5 text-emerald-400 fill-emerald-400/20" />
                Contact: +91-73210 22622
              </a>
            </div>

            {/* Trust Highlights */}
            <div className="pt-6 border-t border-slate-800/80 grid grid-cols-3 gap-4 text-xs font-semibold text-slate-300">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                Verified Vet Doctors
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                Digital E-Prescription
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-emerald-400 shrink-0" />
                24/7 Helpline Support
              </div>
            </div>

          </div>

          {/* Right Image Container (Replaced card with Vet Image + Doctor Name Overlay) */}
          <div className="lg:col-span-5 relative flex justify-center">
            
            <div className="relative w-full max-w-md group">
              <div className="relative rounded-3xl overflow-hidden border-4 border-slate-700/80 shadow-2xl aspect-[4/5] glass-dark">
                
                {/* 2. यहाँ <img /> में imported image (rahulImg) pass की गई है */}
                <img 
                  src={rahulImg} 
                  alt="Dr. Rahul Yadav - Veterinary Doctor" 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />

                {/* Dark Gradient Overlay for Name at Bottom */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent flex flex-col justify-end p-6">
                  <div className="bg-slate-900/90 backdrop-blur-md p-4 rounded-2xl border border-slate-700/90 shadow-2xl space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="bg-emerald-500 text-slate-950 font-black text-[10px] uppercase px-2.5 py-0.5 rounded-full tracking-wider">
                        Chief Veterinary Specialist
                      </span>
                      <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping" title="Online Now"></span>
                    </div>

                    <h3 className="text-xl font-black text-white font-outfit">
                      Dr. Rahul Yadav
                    </h3>
                    <p className="text-xs text-emerald-400 font-medium">
                      B.V.Sc & A.H, M.V.Sc (Bovine & Small Animal Specialist)
                    </p>
                    <p className="text-[11px] text-slate-300 pt-1">
                      Phone / WhatsApp: <strong className="text-white font-bold">+91 73210 22622</strong>
                    </p>
                  </div>
                </div>

              </div>
            </div>

          </div>

        </div>
      </section>

      {/* ANIMAL CATEGORY SELECTOR TABS */}
      <section className="space-y-4">
        <div className="text-center space-y-2">
          <span className="text-xs font-extrabold uppercase tracking-widest text-emerald-700">Specialized Animal Care</span>
          <h2 className="text-3xl font-extrabold text-slate-900">Which animal do you need help with?</h2>
        </div>

        <AnimalSelector 
          selectedCategory={selectedAnimal} 
          onSelectCategory={setSelectedAnimal} 
        />
      </section>

      {/* AI INTERACTIVE SYMPTOM CHECKER */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6">
        <SymptomChecker 
          onOpenBookingWithAnimal={(animal) => onOpenBooking(animal)} 
        />
      </section>

      {/* FEATURED VETERINARY DOCTORS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 space-y-8">
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-4">
          <div>
            <span className="text-xs font-extrabold uppercase tracking-widest text-emerald-700">Expert Panel</span>
            <h2 className="text-3xl font-extrabold text-slate-900 mt-1">Our Featured Veterinary Doctors</h2>
            <p className="text-slate-600 text-sm mt-1">Consult with experienced bovine, canine, caprine & avian specialists online.</p>
          </div>

          <button 
            onClick={() => setActivePage('services')}
            className="text-emerald-700 font-bold text-sm hover:underline flex items-center gap-1.5"
          >
            View All Doctors & Services <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredDoctors.map((doc) => (
            <DoctorCard
              key={doc.id}
              doctor={doc}
              onBookDoctor={(d) => onOpenBooking(d.animalCategory, d)}
              onSimulateVideoCall={(d) => onSimulateVideoCall(d)}
            />
          ))}
        </div>
      </section>

      {/* WHY DRPET ONLINE CARDS */}
      <section className="bg-slate-900 text-white rounded-3xl p-8 sm:p-12 space-y-10 my-12 relative overflow-hidden">
        <div className="text-center space-y-3 max-w-2xl mx-auto">
          <span className="bg-emerald-500/20 text-emerald-300 text-xs font-extrabold px-3 py-1 rounded-full uppercase tracking-wider">
            Why Choose Dr. RAHUL YADAV JI?
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white">
            Accessible & Stress-Free Vet Care for Every Animal
          </h2>
          <p className="text-slate-400 text-sm">
            We bridge the gap between pet owners, rural dairy farmers, and elite veterinary specialists across India.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-slate-800/80 p-6 rounded-2xl border border-slate-700 space-y-3 hover:border-emerald-500/50 transition">
            <div className="w-12 h-12 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center">
              <Milk className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-white">Zero Transport Stress</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              No need to haul sick cows, heavy bulls, or anxious dogs to faraway urban clinics. Consult directly from your home or dairy farm.
            </p>
          </div>

          <div className="bg-slate-800/80 p-6 rounded-2xl border border-slate-700 space-y-3 hover:border-emerald-500/50 transition">
            <div className="w-12 h-12 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center">
              <Clock className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-white">Instant 24/7 Availability</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Emergency bloat in cows or midnight fever in puppies? Connect with on-call veterinary doctors within 5 minutes.
            </p>
          </div>

          <div className="bg-slate-800/80 p-6 rounded-2xl border border-slate-700 space-y-3 hover:border-emerald-500/50 transition">
            <div className="w-12 h-12 rounded-xl bg-teal-500/20 text-teal-400 flex items-center justify-center">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-white">Digital E-Prescriptions</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Receive official digital prescriptions with exact dosages directly on WhatsApp and SMS for easy chemist fulfillment.
            </p>
          </div>

          <div className="bg-slate-800/80 p-6 rounded-2xl border border-slate-700 space-y-3 hover:border-emerald-500/50 transition">
            <div className="w-12 h-12 rounded-xl bg-purple-500/20 text-purple-400 flex items-center justify-center">
              <Award className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-white">Affordable Consult Fees</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              High-quality specialist advice starting at just ₹249 per consult, making expert care accessible to rural cattle farmers.
            </p>
          </div>
        </div>
      </section>

      {/* VET DOCTOR ENROLLMENT BANNER */}
      <section className="bg-gradient-to-r from-emerald-800 to-teal-900 rounded-3xl p-8 sm:p-10 text-white flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl">
        <div className="space-y-2 max-w-xl">
          <span className="bg-white/20 text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
            For Veterinary Doctors
          </span>
          <h3 className="text-2xl sm:text-3xl font-extrabold text-white">
            Set Up Your Virtual Clinic & Expand Your Practice in 10 Minutes
          </h3>
          <p className="text-emerald-100 text-sm">
            Join Dr. RAHUL YADAV JI to offer tele-consultations to pet parents and dairy farmers nationwide.
          </p>
        </div>

        <button 
          onClick={() => setActivePage('contact')}
          className="bg-white text-emerald-950 hover:bg-emerald-50 font-black px-8 py-3.5 rounded-2xl text-sm shadow-lg shrink-0 transition"
        >
          Enroll as Veterinary Doctor
        </button>
      </section>

    </div>
  );
}