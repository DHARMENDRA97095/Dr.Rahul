import React from 'react';
import { Star, Award, Clock, MessageCircle } from 'lucide-react';

export default function DoctorCard({ doctor, onBookDoctor }) {
  const whatsappText = encodeURIComponent(`Hello ${doctor.name}, I would like to consult with you for my ${doctor.animalCategory}.`);
  const whatsappUrl = `https://wa.me/917321022622?text=${whatsappText}`;

  return (
    <div className="glass-card rounded-3xl p-6 hover:shadow-2xl transition-all duration-300 border border-slate-200/90 flex flex-col justify-between group relative overflow-hidden">
      
      {/* Top Header Badge */}
      <div>
        <div className="flex items-start justify-between gap-3 mb-4">
          <div className="relative">
            <img 
              src={doctor.avatar} 
              alt={doctor.name} 
              className="w-20 h-20 rounded-2xl object-cover border-2 border-emerald-500 shadow-md group-hover:scale-105 transition-transform"
            />
            {doctor.availableToday && (
              <span className="absolute -bottom-1 -right-1 w-4 h-4 rounded-full bg-emerald-500 border-2 border-white ring-2 ring-emerald-400/30" title="Online Now"></span>
            )}
          </div>

          <div className="text-right">
            <span className="inline-block bg-slate-900 text-emerald-400 text-xs font-black px-2.5 py-1 rounded-full uppercase tracking-wider mb-1">
              {doctor.badge}
            </span>
            <div className="flex items-center justify-end gap-1 text-amber-500 text-sm font-bold">
              <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
              {doctor.rating} <span className="text-slate-400 text-xs font-normal">({doctor.reviewsCount})</span>
            </div>
          </div>
        </div>

        {/* Name & Qualifications */}
        <h3 className="text-lg font-extrabold text-slate-900 group-hover:text-emerald-700 transition-colors">
          {doctor.name}
        </h3>
        <p className="text-xs font-semibold text-emerald-700 mb-1">{doctor.title}</p>
        <p className="text-xs text-slate-500 mb-3">{doctor.degrees}</p>

        {/* Specialization */}
        <div className="bg-slate-50 p-3 rounded-xl border border-slate-200/60 mb-4">
          <p className="text-xs text-slate-600 font-medium leading-relaxed">
            <span className="font-bold text-slate-900">Focus:</span> {doctor.specialization}
          </p>
        </div>

        {/* Experience */}
        <div className="flex items-center justify-between text-xs text-slate-500 mb-4 pb-4 border-b border-slate-100">
          <span className="flex items-center gap-1">
            <Award className="w-3.5 h-3.5 text-emerald-600" />
            {doctor.experience}
          </span>
          <span className="text-slate-400">{doctor.languages.join(', ')}</span>
        </div>
      </div>

      {/* Pricing & CTA */}
      <div className="space-y-3 pt-2">
        <div className="flex items-center justify-between">
          <div>
            <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Consult Fee</span>
            <span className="text-xl font-black text-slate-900">{doctor.consultFee}</span>
          </div>

          <div className="flex items-center gap-1.5 text-xs text-emerald-600 font-bold bg-emerald-50 px-2.5 py-1 rounded-lg">
            <Clock className="w-3.5 h-3.5" />
            Instantly Available
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2">
          <button
            onClick={() => onBookDoctor(doctor)}
            className="w-full bg-slate-900 hover:bg-slate-800 text-white font-bold py-2.5 px-3 rounded-xl text-xs flex items-center justify-center gap-1.5 transition shadow-sm"
          >
            Book Consult
          </button>
          
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-2.5 px-3 rounded-xl text-xs flex items-center justify-center gap-1.5 transition shadow-md shadow-emerald-600/20 text-center"
          >
            <MessageCircle className="w-4 h-4 fill-white text-emerald-600" />
            WhatsApp
          </a>
        </div>
      </div>

    </div>
  );
}
