import React from 'react';
import { MessageCircle } from 'lucide-react';

export default function WhatsAppWidget() {
  const handleWhatsAppClick = () => {
    window.open("https://wa.me/917321022622?text=Hello%20Dr%20RAHUL%20YADAV%20JI!%20I%20need%20veterinary%20advice%20for%20my%20animal.", "_blank");
  };

  return (
    <div className="fixed bottom-6 right-6 z-40 flex items-center group">
      <button
        onClick={handleWhatsAppClick}
        className="relative bg-emerald-500 hover:bg-emerald-600 text-white rounded-full p-4 shadow-2xl shadow-emerald-500/40 flex items-center gap-3 transition-all duration-300 transform group-hover:scale-105"
        title="Chat on WhatsApp (+91 73210 22622)"
      >
        <MessageCircle className="w-7 h-7 fill-white text-emerald-500" />
        
        <span className="max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-500 ease-in-out whitespace-nowrap text-sm font-black pr-2">
          Chat on WhatsApp
        </span>

        <span className="absolute -top-1 -right-1 flex h-3 w-3">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-400"></span>
        </span>
      </button>
    </div>
  );
}
