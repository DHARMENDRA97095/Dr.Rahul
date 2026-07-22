import React from 'react';
import { Milk, Dog, Cat, ShieldAlert, Egg, Sparkles } from 'lucide-react';

export const animalCategories = [
  { id: 'All', label: 'All Animals', icon: Sparkles, badge: 'Full Care' },
  { id: 'Cow', label: 'Cow & Cattle', icon: Milk, badge: 'Bovine Care', color: 'from-emerald-500 to-teal-600' },
  { id: 'Dog', label: 'Dog & Canine', icon: Dog, badge: 'Pet Wellness', color: 'from-amber-500 to-orange-600' },
  { id: 'Cat', label: 'Cat & Feline', icon: Cat, badge: 'Small Animal', color: 'from-teal-500 to-cyan-600' },
  { id: 'Goat', label: 'Goat & Sheep', icon: ShieldAlert, badge: 'Livestock', color: 'from-purple-500 to-indigo-600' },
  { id: 'Poultry', label: 'Poultry & Birds', icon: Egg, badge: 'Avian Farm', color: 'from-rose-500 to-red-600' },
];

export default function AnimalSelector({ selectedCategory, onSelectCategory }) {
  return (
    <div className="flex items-center justify-start md:justify-center gap-3 overflow-x-auto pb-4 pt-2 no-scrollbar scroll-smooth">
      {animalCategories.map((cat) => {
        const Icon = cat.icon;
        const isSelected = selectedCategory === cat.id;

        return (
          <button
            key={cat.id}
            onClick={() => onSelectCategory(cat.id)}
            className={`shrink-0 relative group px-5 py-3.5 rounded-2xl flex items-center gap-3 transition-all cursor-pointer ${
              isSelected
                ? 'bg-slate-900 text-white shadow-xl shadow-slate-900/20 scale-105 border border-slate-700 font-bold'
                : 'bg-white text-slate-700 hover:bg-slate-50 border border-slate-200/90 shadow-sm font-semibold'
            }`}
          >
            <div className={`p-2 rounded-xl transition-all ${
              isSelected 
                ? 'bg-emerald-500 text-white shadow-md' 
                : 'bg-slate-100 text-slate-600 group-hover:bg-emerald-100 group-hover:text-emerald-700'
            }`}>
              <Icon className="w-5 h-5" />
            </div>

            <div className="text-left">
              <span className="block text-sm leading-snug">{cat.label}</span>
              <span className={`text-[10px] uppercase font-bold tracking-wider ${
                isSelected ? 'text-emerald-400' : 'text-slate-400 group-hover:text-emerald-600'
              }`}>
                {cat.badge}
              </span>
            </div>

            {isSelected && (
              <span className="absolute -top-1 -right-1 w-3 h-3 rounded-full bg-emerald-400 border-2 border-white"></span>
            )}
          </button>
        );
      })}
    </div>
  );
}
