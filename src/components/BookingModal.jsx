import React, { useState } from 'react';
import { 
  X, 
  Video, 
  CheckCircle2, 
  User, 
  Phone, 
  MapPin, 
  Stethoscope,
  ShieldCheck,
  Clock,
  MessageSquare
} from 'lucide-react';

export default function BookingModal({ isOpen, onClose, initialAnimal = 'Cow', initialDoctor = null }) {
  const [animal, setAnimal] = useState(initialAnimal);
  const [ownerName, setOwnerName] = useState('');
  const [phone, setPhone] = useState('');
  const [location, setLocation] = useState('');
  const [symptomNotes, setSymptomNotes] = useState('');
  const [selectedTime, setSelectedTime] = useState('Instant (Within 5 Mins)');
  const [isSuccess, setIsSuccess] = useState(false);
  const [generatedUrl, setGeneratedUrl] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();

    const messageText = `Hello Dr. RAHUL YADAV JI!

*New Video Consultation Request*
🐾 *Animal Type:* ${animal}
👤 *Owner Name:* ${ownerName}
📞 *Phone Number:* ${phone}
📍 *City / Village:* ${location || 'Not Specified'}
⏰ *Preferred Time:* ${selectedTime}
💬 *Symptoms / Health Issue:* ${symptomNotes || 'No notes provided'}`;

    const encoded = encodeURIComponent(messageText);
    const whatsappLink = `https://wa.me/917321022622?text=${encoded}`;
    
    setGeneratedUrl(whatsappLink);
    setIsSuccess(true);

    // Open WhatsApp in new tab automatically
    window.open(whatsappLink, '_blank');
  };

  const handleReset = () => {
    setIsSuccess(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/75 backdrop-blur-md animate-fadeIn">
      <div className="bg-white rounded-3xl max-w-2xl w-full border border-slate-200 shadow-2xl overflow-hidden relative max-h-[90vh] flex flex-col">
        
        {/* Modal Header */}
        <div className="bg-slate-900 text-white p-6 flex items-center justify-between border-b border-slate-800">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-600 flex items-center justify-center text-white">
              <Stethoscope className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-white">Book Vet Video Consultation</h3>
              <p className="text-xs text-emerald-400">Direct WhatsApp Dispatch to Doctor (+91 73210 22622)</p>
            </div>
          </div>

          <button 
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Content */}
        <div className="p-6 overflow-y-auto">
          
          {isSuccess ? (
            <div className="py-8 text-center space-y-6">
              <div className="w-20 h-20 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto ring-8 ring-emerald-50">
                <CheckCircle2 className="w-12 h-12" />
              </div>

              <div className="space-y-2">
                <span className="bg-emerald-100 text-emerald-800 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                  Redirected to WhatsApp!
                </span>
                <h3 className="text-2xl font-extrabold text-slate-900">
                  Data Sent to Veterinary Doctor
                </h3>
                <p className="text-sm text-slate-600 max-w-md mx-auto">
                  Your booking details for <span className="font-bold text-emerald-700">{animal}</span> have been formatted and sent to <span className="font-bold text-slate-900">+91 73210 22622</span> via WhatsApp.
                </p>
              </div>

              <div className="pt-2 flex flex-col sm:flex-row justify-center gap-3">
                {generatedUrl && (
                  <a
                    href={generatedUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold px-6 py-3 rounded-xl text-sm flex items-center justify-center gap-2 shadow-lg shadow-emerald-600/20"
                  >
                    <MessageSquare className="w-4 h-4 fill-white" />
                    Open WhatsApp Chat Again
                  </a>
                )}
                
                <button
                  onClick={handleReset}
                  className="bg-slate-900 hover:bg-slate-800 text-white font-bold px-6 py-3 rounded-xl text-sm"
                >
                  Close Window
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              
              {/* Animal Category Selection */}
              <div>
                <label className="block text-xs font-extrabold uppercase text-slate-500 mb-2">
                  1. Select Animal Patient Type
                </label>
                <div className="grid grid-cols-3 sm:grid-cols-5 gap-2">
                  {[
                    { name: 'Cow', label: 'Cow / Bull' },
                    { name: 'Dog', label: 'Dog' },
                    { name: 'Cat', label: 'Cat' },
                    { name: 'Goat', label: 'Goat' },
                    { name: 'Poultry', label: 'Poultry' }
                  ].map((item) => (
                    <button
                      type="button"
                      key={item.name}
                      onClick={() => setAnimal(item.name)}
                      className={`p-3 rounded-xl border text-xs font-bold text-center transition ${
                        animal === item.name
                          ? 'bg-emerald-600 text-white border-emerald-600 shadow-md'
                          : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                      }`}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Owner / Farmer Contact Info */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Your Full Name (Owner / Farmer)
                  </label>
                  <div className="relative">
                    <User className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                    <input
                      type="text"
                      required
                      placeholder="e.g. Ramesh Kumar"
                      value={ownerName}
                      onChange={(e) => setOwnerName(e.target.value)}
                      className="w-full pl-9 pr-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    WhatsApp / Mobile Number
                  </label>
                  <div className="relative">
                    <Phone className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                    <input
                      type="tel"
                      required
                      placeholder="10-digit phone number"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full pl-9 pr-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    />
                  </div>
                </div>
              </div>

              {/* Location & Time Slot */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    City / Village & State
                  </label>
                  <div className="relative">
                    <MapPin className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                    <input
                      type="text"
                      placeholder="e.g. Karnal, Haryana"
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                      className="w-full pl-9 pr-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Preferred Consultation Time
                  </label>
                  <div className="relative">
                    <Clock className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                    <select
                      value={selectedTime}
                      onChange={(e) => setSelectedTime(e.target.value)}
                      className="w-full pl-9 pr-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    >
                      <option value="Instant (Within 5 Mins)">Instant (Within 5 Mins)</option>
                      <option value="10:30 AM">Today 10:30 AM</option>
                      <option value="02:00 PM">Today 02:00 PM</option>
                      <option value="05:30 PM">Today 05:30 PM</option>
                      <option value="08:00 PM">Today 08:00 PM</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Symptom Notes */}
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Describe Health Issue / Symptoms
                </label>
                <textarea
                  rows="3"
                  placeholder="e.g. Cow has fever and swelling on udder since yesterday morning..."
                  value={symptomNotes}
                  onChange={(e) => setSymptomNotes(e.target.value)}
                  className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                ></textarea>
              </div>

              {/* Submit CTA */}
              <div className="pt-2 border-t border-slate-100 flex items-center justify-between">
                <div className="text-xs text-slate-500 flex items-center gap-1">
                  <ShieldCheck className="w-4 h-4 text-emerald-600" />
                  Sends formatted info directly to WhatsApp (+91 73210 22622)
                </div>

                <button
                  type="submit"
                  className="bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold px-6 py-3 rounded-xl text-sm flex items-center gap-2 transition shadow-lg shadow-emerald-600/25 cursor-pointer"
                >
                  <MessageSquare className="w-4 h-4 fill-white" />
                  Submit & Send to WhatsApp
                </button>
              </div>

            </form>
          )}

        </div>

      </div>
    </div>
  );
}
