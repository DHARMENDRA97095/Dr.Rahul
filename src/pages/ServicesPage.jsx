import React, { useState } from 'react';
import { servicesData } from '../data/servicesData';
import AnimalSelector from '../components/AnimalSelector';
import { 
  CheckCircle2, 
  Video, 
  PhoneCall, 
  ShieldCheck, 
  Stethoscope, 
  Milk, 
  Dog, 
  Egg, 
  ShieldAlert,
  ArrowRight,
  Sparkles
} from 'lucide-react';

export default function ServicesPage({ setActivePage, onOpenBooking }) {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filteredServices = selectedCategory === 'All'
    ? servicesData
    : servicesData.filter(s => s.category === selectedCategory || s.category === 'General');

  return (
    <div className="space-y-12 py-8 max-w-7xl mx-auto px-4 sm:px-6">
      
      {/* Header */}
      <div className="text-center space-y-4 max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-2 bg-emerald-100 text-emerald-800 text-xs font-bold px-3 py-1 rounded-full border border-emerald-200">
          <Stethoscope className="w-4 h-4 text-emerald-600" />
          Comprehensive Veterinary Services
        </div>

        <h1 className="text-4xl sm:text-5xl font-black text-slate-900 tracking-tight font-outfit">
          Specialized Health Solutions for <span className="text-emerald-600">Cows, Dogs & Farm Animals</span>
        </h1>

        <p className="text-slate-600 text-base">
          From dairy cattle mastitis management to canine emergency video consults, select your animal category below to explore our tailored care offerings.
        </p>
      </div>

      {/* Filter Tabs */}
      <AnimalSelector 
        selectedCategory={selectedCategory} 
        onSelectCategory={setSelectedCategory} 
      />

      {/* Services Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {filteredServices.map((service) => (
          <div 
            key={service.id}
            className="glass-card rounded-3xl overflow-hidden border border-slate-200 shadow-xl flex flex-col justify-between hover:shadow-2xl transition duration-300 group"
          >
            <div>
              {/* Image Banner */}
              <div className="relative h-56 overflow-hidden">
                <img 
                  src={service.image} 
                  alt={service.title} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent flex items-end p-6">
                  <div>
                    <span className="bg-emerald-500 text-slate-950 text-[10px] font-black uppercase px-2.5 py-1 rounded-full mb-2 inline-block">
                      {service.category} Service
                    </span>
                    <h3 className="text-xl font-black text-white">{service.title}</h3>
                  </div>
                </div>
              </div>

              {/* Service Subtitle & Features */}
              <div className="p-6 space-y-4">
                <p className="text-xs font-semibold text-slate-500">{service.subtitle}</p>

                <div className="space-y-2 pt-2 border-t border-slate-100">
                  <span className="text-xs font-extrabold uppercase tracking-wider text-slate-400">What's Included:</span>
                  <ul className="space-y-2">
                    {service.features.map((feat, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-xs text-slate-700 font-medium">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Price Footer & CTA */}
            <div className="p-6 pt-0 border-t border-slate-100 flex items-center justify-between mt-4">
              <div>
                <span className="text-[10px] uppercase font-bold text-slate-400 block">Consultation Fee</span>
                <span className="text-lg font-black text-slate-900">{service.price}</span>
              </div>

              <button
                onClick={() => onOpenBooking(service.category)}
                className="bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold px-5 py-2.5 rounded-xl text-xs flex items-center gap-1.5 shadow-md shadow-emerald-600/20 transition"
              >
                <Video className="w-4 h-4" />
                Book This Service
              </button>
            </div>

          </div>
        ))}
      </div>

    </div>
  );
}
