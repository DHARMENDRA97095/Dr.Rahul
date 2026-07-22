import React, { useState } from 'react';
import { animalSymptomsMap } from '../data/symptomsData';
import { 
  Stethoscope, 
  AlertTriangle, 
  CheckCircle2, 
  Activity, 
  ArrowRight, 
  Video, 
  ShieldCheck, 
  Info,
  ChevronDown
} from 'lucide-react';

export default function SymptomChecker({ onOpenBookingWithAnimal }) {
  const [selectedAnimal, setSelectedAnimal] = useState('Cow');
  const [selectedSymptomId, setSelectedSymptomId] = useState('cow-1');

  const symptomsList = animalSymptomsMap[selectedAnimal] || [];
  const currentSymptom = symptomsList.find(s => s.id === selectedSymptomId) || symptomsList[0];

  const handleAnimalChange = (animal) => {
    setSelectedAnimal(animal);
    const newList = animalSymptomsMap[animal] || [];
    if (newList.length > 0) {
      setSelectedSymptomId(newList[0].id);
    }
  };

  return (
    <div className="bg-white rounded-3xl border border-slate-200 shadow-xl overflow-hidden my-8">
      {/* Header Banner */}
      <div className="bg-slate-900 text-white p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 relative overflow-hidden">
        <div className="absolute right-0 top-0 translate-x-8 -translate-y-8 w-64 h-64 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none"></div>
        
        <div className="space-y-1 max-w-xl z-10">
          <div className="inline-flex items-center gap-2 bg-emerald-500/20 text-emerald-300 text-xs font-bold px-3 py-1 rounded-full border border-emerald-500/30">
            <Activity className="w-3.5 h-3.5" />
            AI-Assisted Veterinary Symptom Checker
          </div>
          <h3 className="text-2xl sm:text-3xl font-extrabold text-white">
            What is your animal experiencing?
          </h3>
          <p className="text-slate-400 text-sm">
            Select your animal and symptoms to receive instant triage recommendations, first-aid protocols, and vet consult guidance.
          </p>
        </div>

        <button 
          onClick={() => onOpenBookingWithAnimal(selectedAnimal)}
          className="shrink-0 z-10 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-extrabold px-6 py-3 rounded-2xl flex items-center gap-2 shadow-lg shadow-emerald-500/20 transition transform active:scale-95"
        >
          <Video className="w-5 h-5" />
          Consult Doctor Now
        </button>
      </div>

      {/* Selector & Diagnostic Body */}
      <div className="p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Column: Animal Tabs & Symptom List */}
        <div className="lg:col-span-5 space-y-6">
          
          {/* Animal Buttons */}
          <div>
            <label className="block text-xs font-extrabold uppercase tracking-wider text-slate-500 mb-2">
              1. Choose Animal Category
            </label>
            <div className="grid grid-cols-3 gap-2">
              {['Cow', 'Dog', 'Cat', 'Goat', 'Poultry'].map((animal) => {
                const isSel = selectedAnimal === animal;
                return (
                  <button
                    key={animal}
                    onClick={() => handleAnimalChange(animal)}
                    className={`py-3 px-3 rounded-xl text-sm font-bold transition flex items-center justify-center gap-1.5 border ${
                      isSel
                        ? 'bg-emerald-600 text-white border-emerald-600 shadow-md'
                        : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    {animal === 'Cow' && '🐄 Cow / Bull'}
                    {animal === 'Dog' && '🐕 Dog / Pup'}
                    {animal === 'Cat' && '🐈 Cat / Kitten'}
                    {animal === 'Goat' && '🐐 Goat / Sheep'}
                    {animal === 'Poultry' && '🐓 Poultry'}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Symptom Radio List */}
          <div>
            <label className="block text-xs font-extrabold uppercase tracking-wider text-slate-500 mb-2">
              2. Select Observed Symptom
            </label>
            <div className="space-y-2">
              {symptomsList.map((item) => {
                const isSel = selectedSymptomId === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => setSelectedSymptomId(item.id)}
                    className={`w-full text-left p-3.5 rounded-2xl border text-sm transition-all flex items-start justify-between gap-3 ${
                      isSel
                        ? 'bg-emerald-50/80 border-emerald-500 ring-2 ring-emerald-500/20 text-slate-900 font-bold'
                        : 'bg-white border-slate-200 hover:border-slate-300 text-slate-700'
                    }`}
                  >
                    <span className="leading-snug">{item.symptom}</span>
                    <span className={`text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-md shrink-0 ${
                      item.severity === 'Critical' ? 'bg-rose-100 text-rose-700 border border-rose-200' :
                      item.severity === 'Urgent' || item.severity === 'High' ? 'bg-amber-100 text-amber-800 border border-amber-200' :
                      'bg-slate-100 text-slate-600'
                    }`}>
                      {item.severity}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

        </div>

        {/* Right Column: Triage Result Card */}
        <div className="lg:col-span-7">
          {currentSymptom ? (
            <div className="bg-slate-50 rounded-2xl border border-slate-200/80 p-6 space-y-6 h-full flex flex-col justify-between">
              
              <div className="space-y-4">
                {/* Result Title & Severity */}
                <div className="flex items-center justify-between gap-3 border-b border-slate-200 pb-4">
                  <div>
                    <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Triage Diagnosis Preview</span>
                    <h4 className="text-xl font-bold text-slate-900 mt-0.5">{currentSymptom.cause}</h4>
                  </div>
                  <div className={`px-3 py-1 rounded-xl text-xs font-black uppercase tracking-wider flex items-center gap-1.5 ${
                    currentSymptom.urgent ? 'bg-rose-600 text-white animate-pulse' : 'bg-amber-500 text-slate-950'
                  }`}>
                    <AlertTriangle className="w-3.5 h-3.5" />
                    {currentSymptom.urgent ? 'Requires Vet Consult' : 'Moderate Priority'}
                  </div>
                </div>

                {/* Immediate Recommended Action */}
                <div className="bg-white p-4 rounded-xl border border-slate-200 space-y-1.5 shadow-sm">
                  <div className="flex items-center gap-2 text-emerald-700 font-bold text-sm">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    Immediate Recommended Action:
                  </div>
                  <p className="text-sm text-slate-700 leading-relaxed font-medium">
                    {currentSymptom.action}
                  </p>
                </div>

                {/* First Aid Guidance */}
                <div className="bg-amber-50/80 border border-amber-200 p-4 rounded-xl space-y-1.5">
                  <div className="flex items-center gap-2 text-amber-900 font-bold text-sm">
                    <Info className="w-4 h-4 text-amber-600" />
                    Emergency First-Aid protocol:
                  </div>
                  <p className="text-sm text-amber-950 leading-relaxed">
                    {currentSymptom.firstAid}
                  </p>
                </div>
              </div>

              {/* Bottom Action Footer */}
              <div className="pt-4 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="text-xs text-slate-500 flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-emerald-600" />
                  Reviewed by Certified Veterinary Doctors
                </div>

                <button
                  onClick={() => onOpenBookingWithAnimal(selectedAnimal)}
                  className="w-full sm:w-auto bg-slate-900 hover:bg-slate-800 text-white font-bold px-6 py-3 rounded-xl text-sm flex items-center justify-center gap-2 transition shadow-md"
                >
                  <Stethoscope className="w-4 h-4 text-emerald-400" />
                  Connect with {selectedAnimal} Specialist Vet
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

            </div>
          ) : null}
        </div>

      </div>
    </div>
  );
}
