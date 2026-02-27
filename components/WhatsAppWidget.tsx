
import React, { useState, useEffect } from 'react';

const WhatsAppWidget: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState('');
  const [showMessage, setShowMessage] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  
  const WHATSAPP_NUMBER = "917569601589"; 

  useEffect(() => {
    let timeout: ReturnType<typeof setTimeout>;

    if (isOpen) {
      // Start typing state immediately on open
      setIsTyping(true);
      setShowMessage(false);

      // Wait 3 seconds before showing the actual message
      timeout = setTimeout(() => {
        setIsTyping(false);
        setShowMessage(true);
      }, 3000);
    } else {
      // Reset states when closed
      setShowMessage(false);
      setIsTyping(false);
    }

    return () => clearTimeout(timeout);
  }, [isOpen]);

  const handleSend = () => {
    if (!message.trim()) return;
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank");
    setMessage('');
    setIsOpen(false);
  };

  return (
    <div className="fixed bottom-6 right-6 z-[9999]">
      {/* Floating Button */}
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="wa-bounce bg-[#25D366] text-white w-16 h-16 rounded-full flex items-center justify-center text-3xl shadow-2xl hover:scale-110 transition-transform duration-300 focus:outline-none"
      >
        <i className="fab fa-whatsapp"></i>
      </button>

      {/* Chat Window */}
      <div className={`absolute bottom-24 right-0 w-[320px] bg-white rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.3)] overflow-hidden transition-all duration-300 transform origin-bottom-right ${isOpen ? 'scale-100 opacity-100' : 'scale-0 opacity-0 pointer-events-none'}`}>
        <div className="bg-[#075E54] p-4 flex items-center justify-between text-white">
          <div className="flex items-center gap-3">
            <div className="relative">
              <div className="w-10 h-10 rounded-full bg-slate-200 overflow-hidden border-2 border-white/20">
                <img src="https://ui-avatars.com/api/?name=Swarnajeeth+A&background=random" alt="Support Agent" className="w-full h-full object-cover" />
              </div>
              <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-[#075E54]"></div>
            </div>
            <div>
              <p className="font-bold text-sm leading-tight">Swarnajeeth A</p>
              <p className="text-[10px] opacity-80">Online | Fast Support</p>
            </div>
          </div>
          <button onClick={() => setIsOpen(false)} className="text-white/60 hover:text-white">
            <i className="fas fa-times text-xl"></i>
          </button>
        </div>

        <div className="bg-[#e5ddd5] p-4 min-h-[140px] flex flex-col justify-end">
          {isTyping && (
            <div className="bg-white rounded-lg p-2 px-3 text-xs shadow-sm max-w-[fit-content] relative mb-2 animate-pulse flex items-center gap-2">
              <span className="text-slate-500 italic">Swarnajeeth is typing</span>
              <div className="flex gap-1">
                <span className="w-1 h-1 bg-slate-400 rounded-full animate-bounce [animation-delay:-0.3s]"></span>
                <span className="w-1 h-1 bg-slate-400 rounded-full animate-bounce [animation-delay:-0.15s]"></span>
                <span className="w-1 h-1 bg-slate-400 rounded-full animate-bounce"></span>
              </div>
            </div>
          )}

          {showMessage && (
            <div className="bg-white rounded-lg p-3 text-sm shadow-sm max-w-[90%] relative mb-2 animate-in fade-in slide-in-from-bottom-2 duration-300">
              <div className="absolute top-0 -left-2 w-0 h-0 border-t-8 border-t-white border-l-8 border-l-transparent"></div>
              👋 Hi! I'm Swarnajeeth from LexLeeds. How can I assist with your project today?
              <p className="text-[9px] text-slate-400 text-right mt-1">{new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</p>
            </div>
          )}
        </div>

        <div className="p-3 bg-white border-t flex items-center gap-2">
          <input 
            type="text" 
            placeholder="Type a message..."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSend()}
            className="flex-grow bg-slate-50 border border-slate-200 rounded-full py-2.5 px-4 text-sm focus:outline-none focus:ring-2 focus:ring-[#25D366]"
          />
          <button 
            onClick={handleSend}
            className="w-10 h-10 bg-[#25D366] text-white rounded-full flex items-center justify-center hover:bg-[#128c7e] transition-colors shadow-md"
          >
            <i className="fas fa-paper-plane text-sm"></i>
          </button>
        </div>
      </div>
    </div>
  );
};

export default WhatsAppWidget;
