import React, { useState } from 'react';
import { 
  Phone, 
  Mail, 
  MapPin, 
  Clock, 
  Send, 
  CheckCircle2, 
  ChevronDown, 
  MessageSquare
} from 'lucide-react';

export default function ContactPage({ onOpenBooking }) {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    animalType: 'Cow',
    city: '',
    message: ''
  });

  const [openFaq, setOpenFaq] = useState(0);

  const faqs = [
    {
      q: "How does an online video vet consultation work for large cattle like cows?",
      a: "It's simple! When you book a consult, you will receive a WhatsApp video call link. You open the link on your smartphone, turn on your camera, and show the cow's symptoms (e.g. udder swelling, skin nodules, eyes) directly to the veterinary specialist. The doctor assesses the condition and sends an E-Prescription instantly."
    },
    {
      q: "Are the veterinary doctors certified?",
      a: "Yes! Every doctor on Dr. RAHUL YADAV JI holds an accredited B.V.Sc & A.H or M.V.Sc degree and is registered with State Veterinary Councils across India."
    },
    {
      q: "Can I get an official prescription for buying animal medicines locally?",
      a: "Absolutely. After your video consultation, a digitally signed E-Prescription with exact medicine names, dosages, and administration instructions will be sent via SMS and WhatsApp. You can show this at any local chemist or Para-vet station."
    },
    {
      q: "What should I do in an extreme emergency like severe cow bloat or puppy poisoning?",
      a: "Immediately dial our Helpline at +91 73210 22622 for priority triage. Our on-call emergency vet will connect with you within 3 minutes for immediate first-aid instructions."
    }
  ];

  const handleSubmit = (e) => {
    e.preventDefault();

    const text = `Hello Dr. RAHUL YADAV JI!

*New General / Symptom Inquiry*
👤 *Name:* ${formData.name}
📞 *Phone:* ${formData.phone}
🐾 *Animal Type:* ${formData.animalType}
📍 *City/Village:* ${formData.city || 'Not specified'}
💬 *Query / Issue:* ${formData.message}`;

    const encoded = encodeURIComponent(text);
    const whatsappUrl = `https://wa.me/917321022622?text=${encoded}`;

    setSubmitted(true);
    window.open(whatsappUrl, '_blank');
  };

  return (
    <div className="space-y-16 py-8 max-w-7xl mx-auto px-4 sm:px-6">
      
      {/* Page Header */}
      <div className="text-center space-y-4 max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-2 bg-emerald-100 text-emerald-800 text-xs font-bold px-3 py-1 rounded-full border border-emerald-200">
          <Phone className="w-4 h-4 text-emerald-600" />
          Contact & 24/7 Helpline
        </div>

        <h1 className="text-4xl sm:text-5xl font-black text-slate-900 tracking-tight font-outfit">
          We Are Here for <span className="text-emerald-600">Your Animal's Health</span>
        </h1>

        <p className="text-slate-600 text-base">
          Have questions or need emergency assistance for your cow, dog, or livestock? Get in touch with our veterinary support team 24 hours a day.
        </p>
      </div>

      {/* Grid: Contact Details & Form */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        
        {/* Left Column: Contact Cards */}
        <div className="lg:col-span-5 space-y-6">
          
          {/* Toll Free Banner */}
          <div className="bg-gradient-to-br from-slate-900 to-slate-950 text-white p-6 rounded-3xl border border-slate-800 space-y-4 shadow-xl relative overflow-hidden">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-emerald-500 text-slate-950 flex items-center justify-center font-black">
                <Phone className="w-6 h-6" />
              </div>
              <div>
                <span className="text-xs text-emerald-400 font-bold uppercase tracking-wider">Direct Vet Hotline</span>
                <h3 className="text-2xl font-black text-white">+91 73210 22622</h3>
              </div>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              Available 24 hours a day, 7 days a week for urgent livestock triage, video consult assistance, and emergency vet advice.
            </p>
          </div>

          {/* Info Items */}
          <div className="space-y-4">
            <div className="glass-card p-5 rounded-2xl border border-slate-200 flex items-start gap-4">
              <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0">
                <Mail className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-slate-900">Email Support</h4>
                <p className="text-xs text-slate-600 mt-0.5">support@drrahulyadavji.in</p>
                <p className="text-xs text-slate-400">Response within 2 hours</p>
              </div>
            </div>

            <div className="glass-card p-5 rounded-2xl border border-slate-200 flex items-start gap-4">
              <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center shrink-0">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-slate-900">Headquarters</h4>
                <p className="text-xs text-slate-600 mt-0.5 leading-relaxed">
                  Tertiary Care Pvt. Ltd., 2nd Floor, JC Chambers, Panampilly Nagar, Ernakulam, Kerala - 682036
                </p>
              </div>
            </div>

            <div className="glass-card p-5 rounded-2xl border border-slate-200 flex items-start gap-4">
              <div className="w-10 h-10 rounded-xl bg-teal-100 text-teal-700 flex items-center justify-center shrink-0">
                <Clock className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-slate-900">Operating Hours</h4>
                <p className="text-xs text-slate-600 mt-0.5">Virtual Clinic: Open 24/7 (Mon - Sun)</p>
              </div>
            </div>
          </div>

        </div>

        {/* Right Column: Contact Form */}
        <div className="lg:col-span-7">
          <div className="glass-card p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-xl space-y-6">
            
            <div>
              <h3 className="text-2xl font-bold text-slate-900">Send Query Directly to WhatsApp</h3>
              <p className="text-xs text-slate-500 mt-1">Fill in the details below to dispatch formatted symptoms directly to +91 73210 22622.</p>
            </div>

            {submitted ? (
              <div className="py-8 text-center space-y-4 bg-emerald-50 rounded-2xl border border-emerald-200 p-6">
                <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
                <h4 className="text-xl font-bold text-slate-900">Message Redirected!</h4>
                <p className="text-xs text-slate-600 max-w-md mx-auto">
                  Thank you, <span className="font-bold">{formData.name}</span>. Your message regarding your <span className="font-bold text-emerald-700">{formData.animalType}</span> has been dispatched to WhatsApp (+91 73210 22622).
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="bg-emerald-600 text-white font-bold text-xs px-6 py-2.5 rounded-xl"
                >
                  Send Another Query
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Your Name</label>
                    <input
                      type="text"
                      required
                      placeholder="Full Name"
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                      className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Phone Number</label>
                    <input
                      type="tel"
                      required
                      placeholder="10-digit mobile number"
                      value={formData.phone}
                      onChange={(e) => setFormData({...formData, phone: e.target.value})}
                      className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Animal Category</label>
                    <select
                      value={formData.animalType}
                      onChange={(e) => setFormData({...formData, animalType: e.target.value})}
                      className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 font-medium"
                    >
                      <option value="Cow">Cow / Cattle</option>
                      <option value="Dog">Dog</option>
                      <option value="Cat">Cat</option>
                      <option value="Goat">Goat / Sheep</option>
                      <option value="Poultry">Poultry / Bird</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">City / Village</label>
                    <input
                      type="text"
                      placeholder="State or City"
                      value={formData.city}
                      onChange={(e) => setFormData({...formData, city: e.target.value})}
                      className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Describe Animal Symptoms</label>
                  <textarea
                    rows="4"
                    required
                    placeholder="Tell us what problem your animal is facing..."
                    value={formData.message}
                    onChange={(e) => setFormData({...formData, message: e.target.value})}
                    className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold py-3.5 rounded-xl text-sm flex items-center justify-center gap-2 transition shadow-lg shadow-emerald-600/20"
                >
                  <MessageSquare className="w-4 h-4 fill-white" />
                  Submit & Send to WhatsApp
                </button>

              </form>
            )}

          </div>
        </div>

      </div>

      {/* Accordion FAQs */}
      <div className="space-y-6 pt-6">
        <div className="text-center space-y-2 max-w-2xl mx-auto">
          <span className="text-xs font-extrabold uppercase tracking-widest text-emerald-700">Frequently Asked Questions</span>
          <h2 className="text-3xl font-extrabold text-slate-900">Common Queries about Online Vet Care</h2>
        </div>

        <div className="max-w-3xl mx-auto space-y-3">
          {faqs.map((faq, index) => {
            const isOpen = openFaq === index;
            return (
              <div key={index} className="glass-card rounded-2xl border border-slate-200 overflow-hidden">
                <button
                  onClick={() => setOpenFaq(isOpen ? null : index)}
                  className="w-full p-5 text-left font-bold text-slate-900 text-sm flex items-center justify-between gap-4 hover:bg-slate-50 transition"
                >
                  <span>{faq.q}</span>
                  <ChevronDown className={`w-5 h-5 text-emerald-600 shrink-0 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
                </button>
                {isOpen && (
                  <div className="px-5 pb-5 text-xs text-slate-600 leading-relaxed border-t border-slate-100 pt-3">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

    </div>
  );
}
