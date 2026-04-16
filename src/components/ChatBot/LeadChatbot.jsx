import { useState, useEffect, useRef, use } from "react";

const steps = [
  {
    key: "name",
    text: "May I know your name?",
    options: null
  },
  {
    key: "plotType",
    text: "What type of plots do you want?",
    options: ["Commercial", "Residential"]
  },
  {
    key: "plotSize",
    text: "How much size of plot do you want?",
    options: ["100 sq yd", "200 sq yd", "300 sq yd", "Other"]
  },
  {
    key: "budget",
    text: "What is your budget?",
    options: null
  }
];

export default function LeadChatBot() {
  const [isOpen, setIsOpen] = useState(false);
  const [step, setStep] = useState(0);
  const [messages, setMessages] = useState([
    { from: "bot", text: "Hello! Welcome to The Mero Vrindavan Dham support." }
  ]);
  const [answers, setAnswers] = useState({});
  const [input, setInput] = useState("");

  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, step]);
 useEffect(() => {
    setTimeout(() => {
      setIsOpen(true);
    }, 5000);
  }, []);
  const currentStep = steps[step];

  const playNotificationSound = () => {
    try {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (!AudioContext) return;
      const ctx = new AudioContext();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.type = 'sine';
      osc.frequency.setValueAtTime(500, ctx.currentTime);
      gain.gain.setValueAtTime(0.1, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.2);
      osc.start();
      osc.stop(ctx.currentTime + 0.2);
    } catch (e) {
      console.error("Sound play failed", e);
    }
  };

  const handleWhatsAppRedirect = (finalAnswers) => {
    const phoneNumber = "919557153296";
    let message = "Hello, I am interested in Mero Vrindavan Dham Plots.\n\nHere are my details:\n";
    
    if (finalAnswers.name) message += `- Name: ${finalAnswers.name}\n`;
    if (finalAnswers.plotType) message += `- Plot Type: ${finalAnswers.plotType}\n`;
    if (finalAnswers.plotSize) message += `- Plot Size: ${finalAnswers.plotSize}\n`;
    if (finalAnswers.budget) message += `- Budget: ${finalAnswers.budget}\n`;
    
    const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
  };

  const addAnswer = (value) => {
    const updatedAnswers = {
      ...answers,
      [currentStep.key]: value
    };

    const newMessages = [
      ...messages,
      { from: "user", text: value }
    ];

    const next = step + 1;

    if (next < steps.length) {
      newMessages.push({
        from: "bot",
        text: steps[next].text
      });
      playNotificationSound();
      setStep(next);
    } else {
      newMessages.push(
        {
          from: "bot",
          text: "Thank you! I'm redirecting you to WhatsApp to connect with our experts."
        },
        {
          from: "bot",
          text: "I am suggesting you to click the button to open The Brochur to get more information about our project. Available on our website."
        }
      );
      playNotificationSound();
      
      // Attempt auto-redirect
      setTimeout(() => {
        handleWhatsAppRedirect(updatedAnswers);
      }, 7500);
      
      setStep(steps.length);
      console.log("Lead:", updatedAnswers);
    }

    setAnswers(updatedAnswers);
    setMessages(newMessages);
    setInput("");
  };

  const sendText = () => {
    if (!input.trim()) return;
    addAnswer(input.trim());
  };

  return (
    <>
      {/* Toggle Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 z-50 p-4 bg-[var(--brand-primary)] text-[var(--true-white)] rounded-full shadow-lg ring-2 ring-[var(--brand-accent)] hover:bg-[var(--brand-secondary)] transition-all duration-300 flex items-center justify-center"
        aria-label="Toggle Chat"
      >
        {isOpen ? (
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
        ) : (
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="bubbleGradient" x1="0%" y1="0%" x2="100%" y2="100%">
        {/* FIX: style is now an object {{ ... }} */}
        <stop offset="0%" style={{ stopColor: "#FFEB3B", stopOpacity: 1 }} />
        <stop offset="100%" style={{ stopColor: "#FBC02D", stopOpacity: 1 }} />
      </linearGradient>
      
      <filter id="softShadow" x="-20%" y="-20%" width="150%" height="150%">
        <feGaussianBlur in="SourceAlpha" stdDeviation="1" />
        <feOffset dx="1" dy="2" result="offsetblur" />
        <feComponentTransfer>
          <feFuncA type="linear" slope="0.3" />
        </feComponentTransfer>
        <feMerge>
          <feMergeNode />
          <feMergeNode in="SourceGraphic" />
        </feMerge>
      </filter>
    </defs>

    <path 
      d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" 
      fill="url(#bubbleGradient)" 
      filter="url(#softShadow)"
      stroke="#F57F17" 
      strokeWidth="0.5" // Note: camelCase for React
      strokeLinecap="round" 
      strokeLinejoin="round"
    />
    
    <path 
      d="M19 5H7C5.89543 5 5 5.89543 5 7" 
      stroke="white" 
      strokeWidth="0.8" 
      strokeLinecap="round" 
      opacity="0.4"
    />
  </svg>
        )}
      </button>

      {/* Chat Window */}
      <div
        className={`fixed bottom-24 right-6 w-[90vw] sm:w-[380px] h-[500px] max-h-[70vh] bg-[var(--true-white)] rounded-2xl shadow-2xl border border-[var(--border-primary)] flex flex-col overflow-hidden z-50 transition-all duration-300 origin-bottom-right ${
          isOpen ? "scale-100 opacity-100" : "scale-0 opacity-0 pointer-events-none"
        }`}
      >

      {/* Header */}
      <div className="bg-gradient-to-r from-[var(--brand-primary)] via-[var(--brand-secondary)] to-[var(--brand-accent)] text-[var(--true-white)] px-5 py-4">
        <div className="font-bold text-lg">The Mero Vrindavan Dham</div>
        <div className="text-xs font-normal text-[var(--brand-accent)]">
          Official Support - Online
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4 bg-[var(--section-bg-secondary)]">

        {messages.map((m, i) => (
          <div
            key={i} 
            className={`flex ${m.from === "bot" ? "justify-start" : "justify-end"}`}
          >
            <div
              className={`max-w-[80%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed shadow-sm
                ${m.from === "bot"
                  ? "bg-[var(--true-white)] text-[var(--text-primary)] rounded-tl-none border border-[var(--border-primary)] border-l-4 border-l-[var(--brand-accent)]"
                  : "bg-[var(--brand-primary)] text-[var(--true-white)] rounded-tr-none"}`}
                  style={{animation: 'fadeIn 0.5s ease-in-out'}} >
              {m.text}
            </div>
          </div>
        ))}

        {/* Current question */}
        {step < steps.length && messages[messages.length - 1]?.from === "user" && (
          <div className="flex justify-start">
            <div className="bg-[var(--true-white)] text-[var(--text-primary)] rounded-2xl rounded-tl-none px-4 py-2.5 text-sm shadow-sm border border-[var(--border-primary)] border-l-4 border-l-[var(--brand-accent)]">
              {currentStep.text}
            </div>
          </div>
        )}

        <div ref={bottomRef} />
      </div>

      {/* Input / Options area */}
      <div className="p-4 border-t border-[var(--border-primary)] bg-[var(--true-white)]">

        {/* Step questions */}
        {step < steps.length && (
          <>
            {currentStep.options ? (
              <div className="flex flex-wrap gap-2">
                {currentStep.options.map((opt) => (
                  <button
                    key={opt}
                    onClick={() => addAnswer(opt)}
                    className="border border-[var(--brand-accent)] text-[var(--brand-primary)] rounded-full px-4 py-2 text-sm font-semibold hover:bg-[var(--brand-accent)] hover:text-[var(--brand-primary)] transition-colors duration-200"
                  >
                    {opt}
                  </button>
                ))}
              </div>
            ) : (
              <div className="flex gap-2 items-center">
                <input
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && sendText()}
                  placeholder="Type your answer..."
                  className="flex-1 border border-[var(--border-primary)] rounded-full px-4 py-2 text-sm placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[var(--brand-accent)] focus:ring-1 focus:ring-[var(--brand-accent)]"
                />
                <button
                  onClick={sendText}
                  className="bg-[var(--btn-primary-bg)] text-[var(--btn-primary-text)] p-2.5 rounded-full hover:bg-[var(--btn-primary-hover)] transition-colors shadow-md flex-shrink-0"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="22" y1="2" x2="11" y2="13"></line><polygon points="22 2 15 22 11 13 2 9 22 2"></polygon></svg>
                </button>
              </div>
            )}
          </>
        )}

        {/* Download section after chat */}
        {step >= steps.length && (
           <div className="text-center py-2">
              <button 
                onClick={() => handleWhatsAppRedirect(answers)}
                className="w-full bg-[#25D366] text-white py-3 rounded-xl text-sm hover:bg-[#20bd5a] transition-all shadow-md font-bold flex items-center justify-center gap-2"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"/></svg>
                Open WhatsApp
              </button>
              <p className="text-xs text-[var(--text-muted)] mt-2">If not redirected automatically</p>
           </div>
        )}

      </div>
      </div>
    </>
  );
}
