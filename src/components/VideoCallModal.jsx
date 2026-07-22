import React, { useState, useEffect } from 'react';
import { 
  X, 
  Mic, 
  MicOff, 
  Video as VideoIcon, 
  VideoOff, 
  PhoneOff, 
  MessageSquare, 
  FileText, 
  Send,
  ShieldCheck,
  CheckCircle2,
  Stethoscope,
  Maximize2
} from 'lucide-react';

export default function VideoCallModal({ isOpen, onClose, doctor }) {
  const [micOn, setMicOn] = useState(true);
  const [videoOn, setVideoOn] = useState(true);
  const [callDuration, setCallDuration] = useState(0);
  const [messages, setMessages] = useState([
    { sender: 'doctor', text: `Hello! I am ${doctor?.name || 'Dr. Rajeshwar Sharma'}. Please show me the animal's affected area or symptoms.` },
    { sender: 'doctor', text: 'You can upload photos of the skin nodules or udder if needed.' }
  ]);
  const [inputMsg, setInputMsg] = useState('');
  const [activeRightTab, setActiveRightTab] = useState('chat');

  useEffect(() => {
    let timer;
    if (isOpen) {
      setCallDuration(0);
      timer = setInterval(() => {
        setCallDuration((prev) => prev + 1);
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [isOpen]);

  if (!isOpen) return null;

  const formatTime = (secs) => {
    const mins = Math.floor(secs / 60);
    const s = secs % 60;
    return `${mins.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!inputMsg.trim()) return;
    setMessages((prev) => [...prev, { sender: 'user', text: inputMsg }]);
    setInputMsg('');

    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        { sender: 'doctor', text: 'Thank you for sharing. I am drafting the E-Prescription with dosage details now.' }
      ]);
    }, 1500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-950/90 backdrop-blur-xl animate-fadeIn">
      <div className="bg-slate-900 rounded-3xl max-w-5xl w-full border border-slate-800 shadow-2xl overflow-hidden flex flex-col lg:flex-row h-[85vh] relative">
        
        {/* Main Video Section */}
        <div className="flex-1 bg-slate-950 relative flex flex-col justify-between p-4 overflow-hidden">
          
          {/* Top Video Overlay Header */}
          <div className="z-10 flex items-center justify-between bg-slate-900/80 backdrop-blur-md p-3 rounded-2xl border border-slate-800">
            <div className="flex items-center gap-3">
              <div className="w-3 h-3 rounded-full bg-emerald-400 animate-ping"></div>
              <div>
                <h4 className="text-sm font-bold text-white flex items-center gap-2">
                  {doctor?.name || 'Dr. Rajeshwar Sharma'}
                  <span className="bg-emerald-500/20 text-emerald-300 text-[10px] px-2 py-0.5 rounded-full border border-emerald-500/30">
                    Live Vet Doctor
                  </span>
                </h4>
                <p className="text-[11px] text-slate-400">
                  {doctor?.specialization || 'Bovine & Large Animal Care'} • Duration: <span className="font-mono text-emerald-400">{formatTime(callDuration)}</span>
                </p>
              </div>
            </div>

            <button 
              onClick={onClose}
              className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Video Stream Main Frame (Doctor view simulation) */}
          <div className="absolute inset-0 flex items-center justify-center">
            {videoOn ? (
              <div className="relative w-full h-full">
                <img 
                  src={doctor?.avatar || "https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&q=80&w=1200"} 
                  alt="Doctor Stream" 
                  className="w-full h-full object-cover opacity-90"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-slate-950/40"></div>
              </div>
            ) : (
              <div className="text-center space-y-3">
                <div className="w-24 h-24 rounded-full bg-slate-800 border-2 border-slate-700 flex items-center justify-center mx-auto text-slate-400">
                  <Stethoscope className="w-12 h-12" />
                </div>
                <p className="text-slate-400 text-sm">Doctor Camera Off</p>
              </div>
            )}

            {/* Self PIP View (Animal/Owner camera simulation) */}
            <div className="absolute bottom-20 right-4 w-36 sm:w-48 h-28 sm:h-36 rounded-2xl overflow-hidden border-2 border-emerald-500/50 shadow-2xl bg-slate-900 group">
              <img 
                src="https://images.unsplash.com/photo-1546445317-29f4545e9d53?auto=format&fit=crop&q=80&w=400" 
                alt="Animal Feed" 
                className="w-full h-full object-cover"
              />
              <span className="absolute bottom-1 left-2 text-[10px] font-bold text-white bg-slate-950/80 px-1.5 py-0.5 rounded">
                Your Feed (Cow/Pet)
              </span>
            </div>
          </div>

          {/* Bottom Video Controls Bar */}
          <div className="z-10 bg-slate-900/90 backdrop-blur-xl p-3 rounded-2xl border border-slate-800 flex items-center justify-center gap-4 max-w-md mx-auto w-full">
            <button 
              onClick={() => setMicOn(!micOn)}
              className={`p-3 rounded-xl transition ${micOn ? 'bg-slate-800 text-white hover:bg-slate-700' : 'bg-rose-600 text-white'}`}
              title={micOn ? 'Mute Mic' : 'Unmute Mic'}
            >
              {micOn ? <Mic className="w-5 h-5" /> : <MicOff className="w-5 h-5" />}
            </button>

            <button 
              onClick={() => setVideoOn(!videoOn)}
              className={`p-3 rounded-xl transition ${videoOn ? 'bg-slate-800 text-white hover:bg-slate-700' : 'bg-rose-600 text-white'}`}
              title={videoOn ? 'Turn Camera Off' : 'Turn Camera On'}
            >
              {videoOn ? <VideoIcon className="w-5 h-5" /> : <VideoOff className="w-5 h-5" />}
            </button>

            <button 
              onClick={onClose}
              className="bg-rose-600 hover:bg-rose-500 text-white font-bold px-6 py-3 rounded-xl flex items-center gap-2 shadow-lg shadow-rose-600/30 transition transform active:scale-95"
            >
              <PhoneOff className="w-5 h-5" />
              End Call
            </button>
          </div>

        </div>

        {/* Right Side Chat & Prescription Panel */}
        <div className="w-full lg:w-96 bg-slate-900 border-t lg:border-t-0 lg:border-l border-slate-800 flex flex-col justify-between">
          
          {/* Panel Header Tabs */}
          <div className="p-3 border-b border-slate-800 flex items-center gap-2 bg-slate-950">
            <button
              onClick={() => setActiveRightTab('chat')}
              className={`flex-1 py-2 text-xs font-bold rounded-xl flex items-center justify-center gap-1.5 transition ${
                activeRightTab === 'chat' ? 'bg-emerald-600 text-white' : 'text-slate-400 hover:bg-slate-900'
              }`}
            >
              <MessageSquare className="w-4 h-4" /> Live Chat
            </button>
            <button
              onClick={() => setActiveRightTab('prescription')}
              className={`flex-1 py-2 text-xs font-bold rounded-xl flex items-center justify-center gap-1.5 transition ${
                activeRightTab === 'prescription' ? 'bg-emerald-600 text-white' : 'text-slate-400 hover:bg-slate-900'
              }`}
            >
              <FileText className="w-4 h-4" /> E-Prescription
            </button>
          </div>

          {/* Panel Tab Content */}
          <div className="flex-1 p-4 overflow-y-auto space-y-3">
            {activeRightTab === 'chat' ? (
              <div className="space-y-3">
                {messages.map((m, idx) => (
                  <div key={idx} className={`flex ${m.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                    <div className={`max-w-[85%] p-3 rounded-2xl text-xs leading-relaxed ${
                      m.sender === 'user'
                        ? 'bg-emerald-600 text-white rounded-br-none'
                        : 'bg-slate-800 text-slate-200 border border-slate-700 rounded-bl-none'
                    }`}>
                      {m.text}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="bg-slate-950 border border-slate-800 rounded-2xl p-4 space-y-4 text-xs">
                <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                  <div className="flex items-center gap-2 text-emerald-400 font-bold">
                    <ShieldCheck className="w-4 h-4" /> Digital E-Prescription
                  </div>
                  <span className="bg-emerald-500/20 text-emerald-300 text-[10px] px-2 py-0.5 rounded">Active</span>
                </div>

                <div className="space-y-2 text-slate-300">
                  <p><span className="text-slate-500">Doctor:</span> {doctor?.name || 'Dr. Rajeshwar Sharma'}</p>
                  <p><span className="text-slate-500">Rx Date:</span> {new Date().toLocaleDateString()}</p>
                </div>

                <div className="bg-slate-900 p-3 rounded-xl space-y-2 border border-slate-800">
                  <p className="font-bold text-white">Prescribed Medications:</p>
                  <ul className="space-y-1 text-slate-300 list-disc list-inside">
                    <li>Inj. Meloxicam 10ml (IM once daily)</li>
                    <li>Tab. Ceftiofur Sodium / Antiseptic spray</li>
                    <li>Liquid Mineral Mixture (50ml daily)</li>
                  </ul>
                </div>

                <button 
                  onClick={() => alert("E-Prescription PDF Downloaded successfully!")}
                  className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-2.5 rounded-xl text-xs flex items-center justify-center gap-1.5 transition"
                >
                  <FileText className="w-4 h-4" /> Download PDF Prescription
                </button>
              </div>
            )}
          </div>

          {/* Chat Input Bar */}
          {activeRightTab === 'chat' && (
            <form onSubmit={handleSendMessage} className="p-3 border-t border-slate-800 bg-slate-950 flex items-center gap-2">
              <input
                type="text"
                placeholder="Type message to vet doctor..."
                value={inputMsg}
                onChange={(e) => setInputMsg(e.target.value)}
                className="flex-1 bg-slate-900 border border-slate-800 text-white placeholder-slate-500 text-xs px-3 py-2.5 rounded-xl focus:outline-none focus:ring-1 focus:ring-emerald-500"
              />
              <button
                type="submit"
                className="bg-emerald-600 hover:bg-emerald-500 text-white p-2.5 rounded-xl transition"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          )}

        </div>

      </div>
    </div>
  );
}
