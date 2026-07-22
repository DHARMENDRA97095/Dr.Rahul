import React, { useState } from 'react';
import { blogArticles } from '../data/blogData';
import { 
  BookOpen, 
  Clock, 
  User, 
  ArrowRight, 
  X, 
  Share2, 
  Sparkles, 
  Stethoscope 
} from 'lucide-react';

export default function BlogPage() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activeArticle, setActiveArticle] = useState(null);

  const categories = ['All', 'Cow', 'Dog', 'Goat', 'Poultry'];

  const filteredArticles = selectedCategory === 'All'
    ? blogArticles
    : blogArticles.filter(a => a.category === selectedCategory);

  return (
    <div className="space-y-12 py-8 max-w-7xl mx-auto px-4 sm:px-6">
      
      {/* Header */}
      <div className="text-center space-y-4 max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-2 bg-emerald-100 text-emerald-800 text-xs font-bold px-3 py-1 rounded-full border border-emerald-200">
          <BookOpen className="w-4 h-4 text-emerald-600" />
          Veterinary Knowledge Hub
        </div>

        <h1 className="text-4xl sm:text-5xl font-black text-slate-900 tracking-tight font-outfit">
          Animal Healthcare & <span className="text-emerald-600">Livestock Advisory</span>
        </h1>

        <p className="text-slate-600 text-base">
          Written by certified veterinary doctors to help dairy farmers and pet owners recognize symptoms, administer first aid, and prevent disease outbreaks.
        </p>
      </div>

      {/* Category Filter Chips */}
      <div className="flex items-center justify-center gap-2 overflow-x-auto pb-2">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-5 py-2.5 rounded-full text-xs font-bold transition ${
              selectedCategory === cat
                ? 'bg-slate-900 text-white shadow-md'
                : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
            }`}
          >
            {cat === 'All' ? 'All Articles' : `${cat} Care`}
          </button>
        ))}
      </div>

      {/* Articles Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredArticles.map((art) => (
          <div 
            key={art.id}
            onClick={() => setActiveArticle(art)}
            className="glass-card rounded-3xl overflow-hidden border border-slate-200/90 shadow-lg hover:shadow-2xl transition duration-300 flex flex-col justify-between cursor-pointer group"
          >
            <div>
              <div className="relative h-48 overflow-hidden">
                <img 
                  src={art.image} 
                  alt={art.title} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <span className="absolute top-4 left-4 bg-slate-900/90 text-emerald-400 text-[10px] font-black uppercase px-2.5 py-1 rounded-full border border-slate-800">
                  {art.category} Health
                </span>
              </div>

              <div className="p-6 space-y-3">
                <div className="flex items-center gap-4 text-[11px] text-slate-400 font-medium">
                  <span className="flex items-center gap-1">
                    <User className="w-3 h-3 text-emerald-600" />
                    {art.author}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-3 h-3 text-slate-400" />
                    {art.readTime}
                  </span>
                </div>

                <h3 className="text-lg font-extrabold text-slate-900 group-hover:text-emerald-700 transition-colors leading-snug">
                  {art.title}
                </h3>

                <p className="text-xs text-slate-600 leading-relaxed line-clamp-3">
                  {art.summary}
                </p>
              </div>
            </div>

            <div className="p-6 pt-0 border-t border-slate-100 flex items-center justify-between mt-2">
              <span className="text-[11px] text-slate-400 font-semibold">{art.date}</span>
              <span className="text-xs font-bold text-emerald-700 flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                Read Article <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </div>

          </div>
        ))}
      </div>

      {/* Article Detail Modal */}
      {activeArticle && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fadeIn">
          <div className="bg-white rounded-3xl max-w-3xl w-full border border-slate-200 shadow-2xl overflow-hidden relative max-h-[90vh] flex flex-col">
            
            <div className="bg-slate-900 text-white p-6 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="bg-emerald-500 text-slate-950 text-xs font-black px-2.5 py-1 rounded-full uppercase">
                  {activeArticle.category} Article
                </span>
                <span className="text-xs text-slate-400">{activeArticle.date}</span>
              </div>

              <button 
                onClick={() => setActiveArticle(null)}
                className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 sm:p-8 overflow-y-auto space-y-6">
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900 leading-tight">
                {activeArticle.title}
              </h2>

              <div className="flex items-center gap-4 text-xs text-slate-500 pb-4 border-b border-slate-100">
                <span className="font-bold text-slate-800">By {activeArticle.author}</span>
                <span>•</span>
                <span>{activeArticle.readTime}</span>
              </div>

              <img 
                src={activeArticle.image} 
                alt={activeArticle.title} 
                className="w-full h-64 object-cover rounded-2xl border border-slate-200"
              />

              <div className="prose prose-slate max-w-none text-sm text-slate-700 leading-relaxed whitespace-pre-line">
                {activeArticle.content}
              </div>

              <div className="pt-6 border-t border-slate-200 flex justify-between items-center">
                <span className="text-xs text-slate-500 flex items-center gap-1">
                  <Stethoscope className="w-4 h-4 text-emerald-600" />
                  Reviewed by Dr. RAHUL YADAV JI Medical Advisory
                </span>

                <button 
                  onClick={() => setActiveArticle(null)}
                  className="bg-slate-900 text-white font-bold px-6 py-2.5 rounded-xl text-xs"
                >
                  Close Article
                </button>
              </div>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
