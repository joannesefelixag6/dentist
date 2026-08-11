import { useState, useEffect, useRef, FormEvent } from "react";
import { MessageSquare, X, Send, Sparkles, Smile, Phone, Calendar, AlertCircle } from "lucide-react";

interface Message {
  role: "user" | "model";
  content: string;
}

export default function ChatBot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "model",
      content: "👋 **Welcome!** I am **Dr. Bright's Dental AI Assistant**.\n\nI can answer questions regarding our clinical treatments, laser whitening, invisalign guides, pricing, opening schedules, or provide basic first-aid solutions and home care remedies for sudden dental concerns.\n\nHow may I help brighten your smile today?"
    }
  ]);
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Auto scroll to bottom
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const quickPrompts = [
    { label: "🦷 Teeth Care Tips", prompt: "Can you provide some dental health tips and ideal oral hygiene routine guidelines?" },
    { label: "✨ Laser Whitening", prompt: "Tell me about your clinical teeth whitening. Is it safe for enamel and what's the average pricing?" },
    { label: "🦷 Dental Implants", prompt: "What are dental implants and does Bright Smile Dental offer finance installments for them?" },
    { label: "⚠️ Emergency Pain", prompt: "I am experiencing severe toothache pain, what emergency care should I seek right now?" }
  ];

  const handleSendMessage = async (text: string) => {
    if (!text.trim()) return;

    const newUserMessage: Message = { role: "user", content: text };
    setMessages((prev) => [...prev, newUserMessage]);
    setInputValue("");
    setIsTyping(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: [...messages, newUserMessage] })
      });

      const data = await response.json();
      if (response.ok && data?.response) {
        setMessages((prev) => [...prev, { role: "model", content: data.response }]);
      } else {
        setMessages((prev) => [
          ...prev,
          {
            role: "model",
            content: "⚠️ **System Sync Error**\n\nI apologize, but my communication channels are temporarily congested. Feel free to call our main concierge desk directly at **(555) 123-4567** for assistance."
          }
        ]);
      }
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        {
          role: "model",
          content: "⚠️ **Network Unreachable**\n\nPlease ensure your device is connected to the internet, or contact our diagnostic patient care division."
        }
      ]);
    } finally {
      setIsTyping(false);
    }
  };

  const handleFormSubmit = (e: FormEvent) => {
    e.preventDefault();
    handleSendMessage(inputValue);
  };

  // Convert custom simple markdown strings (bold, bullets) to legible text
  const formatMarkdown = (text: string) => {
    return text.split("\n").map((line, idx) => {
      let content = line;
      
      // Handle Heading format
      if (content.startsWith("### ")) {
        return <h5 key={idx} className="font-sans font-extrabold text-sm text-slate-900 dark:text-white mt-3 mb-1">{content.slice(4)}</h5>;
      }
      if (content.startsWith("## ")) {
        return <h4 key={idx} className="font-sans font-extrabold text-md text-slate-900 dark:text-white mt-4 mb-2">{content.slice(3)}</h4>;
      }
      if (content.startsWith("# ")) {
        return <h3 key={idx} className="font-sans font-extrabold text-lg text-slate-900 dark:text-white mt-4 mb-2">{content.slice(2)}</h3>;
      }

      // Handle Bullet pointers
      let isBullet = false;
      if (content.startsWith("- ")) {
        isBullet = true;
        content = content.slice(2);
      } else if (content.startsWith("* ")) {
        isBullet = true;
        content = content.slice(2);
      }

      // Handle bold elements e.g. **text**
      const parts = [];
      let lastIndex = 0;
      const boldRegex = /\*\*(.*?)\*\*/g;
      let match;

      while ((match = boldRegex.exec(content)) !== null) {
        const precedingText = content.slice(lastIndex, match.index);
        if (precedingText) parts.push(precedingText);
        parts.push(<strong key={match.index} className="font-sans font-extrabold text-slate-900 dark:text-white">{match[1]}</strong>);
        lastIndex = boldRegex.lastIndex;
      }
      
      const trailingText = content.slice(lastIndex);
      if (trailingText) parts.push(trailingText);

      const finalContent = parts.length > 0 ? parts : content;

      if (isBullet) {
        return (
          <li key={idx} className="ml-4 list-disc pl-1 text-[12px] sm:text-xs leading-relaxed text-slate-700 dark:text-slate-300">
            {finalContent}
          </li>
        );
      }

      return (
        <p key={idx} className="text-[12px] sm:text-xs leading-relaxed text-slate-700 dark:text-slate-350 min-h-[12px]">
          {finalContent}
        </p>
      );
    });
  };

  return (
    <>
      {/* Floating Chat Bubble Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-5 right-5 z-40 p-4 bg-gradient-to-tr from-blue-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600 text-white rounded-full shadow-2xl hover:scale-110 active:scale-95 transition-all flex items-center justify-center cursor-pointer group"
        aria-label="Toggle Clinical Chatbot"
      >
        <span className="absolute right-full mr-3 px-3 py-1.5 rounded-lg bg-slate-900/90 text-white text-[10px] font-bold tracking-wider uppercase opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap shadow-md pointer-events-none flex items-center gap-1.5">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Clinical AI Support</span>
        </span>
        
        {/* Animated pulse dot */}
        <span className="absolute top-0 right-0 w-3 h-3 rounded-full bg-red-500 border-2 border-white animate-ping" />
        <span className="absolute top-0 right-0 w-3 h-3 rounded-full bg-red-500 border-2 border-white" />
        
        {isOpen ? <X className="w-5.5 h-5.5" /> : <MessageSquare className="w-5.5 h-5.5" />}
      </button>

      {/* Expanded Chat Overlay Window */}
      {isOpen && (
        <div className="fixed bottom-24 right-5 z-40 w-[350px] sm:w-[400px] max-h-[500px] h-[80vh] rounded-3xl bg-white dark:bg-slate-950 shadow-2xl border border-slate-150 dark:border-slate-800/80 flex flex-col justify-between overflow-hidden animate-scale-up">
          
          {/* Header Bar */}
          <div className="p-4 bg-gradient-to-r from-blue-600 via-blue-500 to-cyan-500 text-white flex items-center justify-between shadow-md">
            <div className="flex items-center gap-3 text-left">
              <div className="w-9 h-9 rounded-xl bg-white/25 flex items-center justify-center text-white font-black text-sm relative">
                DS
                <span className="absolute bottom-[-2px] right-[-2px] w-2.5 h-2.5 rounded-full bg-emerald-400 border-2 border-blue-600" />
              </div>
              <div>
                <h4 className="font-sans font-extrabold text-xs sm:text-sm tracking-tight">
                  Dr. Bright's Dental Assistant
                </h4>
                <div className="flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                  <span className="text-[10px] text-blue-105 font-mono text-blue-50">Online Support AI</span>
                </div>
              </div>
            </div>

            {/* Quick action hotline */}
            <div className="flex items-center gap-1">
              <a
                href="tel:5551234567"
                className="p-2 rounded-lg bg-white/20 hover:bg-white/30 text-white"
                title="Call clinic hotline"
                aria-label="Call clinic hotline"
              >
                <Phone className="w-3.5 h-3.5" />
              </a>
              <button
                onClick={() => setIsOpen(false)}
                className="p-2 rounded-lg bg-white/10 hover:bg-white/20 text-white"
                aria-label="Close chatbot panel"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Discussion List Area */}
          <div
            ref={scrollRef}
            className="flex-grow p-4 space-y-4 overflow-y-auto bg-slate-50/50 dark:bg-slate-900/10 custom-scrollbar text-left scroll-smooth"
          >
            {/* Disclaimer Tag */}
            <div className="p-2 rounded-xl bg-amber-50 dark:bg-amber-950/20 text-amber-700 dark:text-amber-400 text-[10px] leading-relaxed flex gap-2 items-start">
              <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5" />
              <span>
                <strong>Triage Notice:</strong> This assistant handles diagnostic pointers. For severe abscesses or sudden dental trauma, utilize our emergency phone line.
              </span>
            </div>

            {/* Print messages */}
            {messages.map((m, idx) => (
              <div
                key={idx}
                className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl p-4 text-xs shadow-sm ${
                    m.role === "user"
                      ? "bg-blue-600 text-white rounded-tr-none"
                      : "bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 border border-slate-100 dark:border-slate-850 rounded-tl-none whitespace-pre-line leading-relaxed space-y-1.5"
                  }`}
                >
                  {m.role === "user" ? (
                    <p className="font-sans text-[12px] sm:text-xs">{m.content}</p>
                  ) : (
                    <div className="space-y-1.5">{formatMarkdown(m.content)}</div>
                  )}
                </div>
              </div>
            ))}

            {/* Gemini Typing Anim */}
            {isTyping && (
              <div className="flex justify-start">
                <div className="rounded-2xl p-4 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-850 rounded-tl-none flex items-center gap-1 shadow-sm">
                  <div className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-bounce" />
                  <div className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-bounce delay-150" />
                  <div className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-bounce delay-300" />
                </div>
              </div>
            )}
          </div>

          {/* Quick Suggestion Chips Box */}
          <div className="p-3 bg-white dark:bg-slate-950 border-t border-slate-100 dark:border-slate-850">
            <div className="flex gap-1.5 overflow-x-auto pb-1.5 pt-0.5 custom-scrollbar-horizontal scroll-smooth no-wrap">
              {quickPrompts.map((q, i) => (
                <button
                  key={i}
                  onClick={() => handleSendMessage(q.prompt)}
                  className="px-3 py-1.5 rounded-xl bg-slate-50 hover:bg-blue-50 text-slate-600 hover:text-blue-600 dark:bg-slate-900 dark:hover:bg-slate-800 dark:text-slate-300 dark:hover:text-cyan-400 text-[10px] font-semibold border border-slate-100 dark:border-slate-800 whitespace-nowrap cursor-pointer transition-all hover:scale-[1.01]"
                >
                  {q.label}
                </button>
              ))}
            </div>
          </div>

          {/* Submission Input Bar */}
          <form
            onSubmit={handleFormSubmit}
            className="p-3 bg-white dark:bg-slate-950 border-t border-slate-100 dark:border-slate-850 flex items-center gap-2"
          >
            <input
              type="text"
              placeholder="Ask me dental guides or details..."
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              className="flex-grow px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-150 dark:border-slate-800 text-xs text-slate-800 dark:text-white focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/10"
            />
            <button
              type="submit"
              disabled={isTyping || !inputValue.trim()}
              className="p-2.5 rounded-xl bg-blue-600 dark:bg-cyan-500 hover:opacity-90 text-white shadow-md disabled:opacity-40 transition-all cursor-pointer"
              aria-label="Send chatbot prompt message"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>

        </div>
      )}
    </>
  );
}
