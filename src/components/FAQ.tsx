import { useState } from "react";
import { ChevronDown, ChevronUp, Search, MessageCircleQuestion } from "lucide-react";
import { FAQS } from "../data";

export default function FAQ() {
  const [openId, setOpenId] = useState<string | null>("faq-1");
  const [searchQuery, setSearchQuery] = useState("");

  const toggleAccordion = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  const filteredFaqs = FAQS.filter(
    (item) =>
      item.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.answer.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <section id="faq" className="py-20 bg-white dark:bg-slate-950">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-4">
          <span className="text-xs font-mono font-bold tracking-widest text-blue-600 dark:text-cyan-400 uppercase bg-blue-50 dark:bg-blue-950/50 px-3 py-1.5 rounded-full inline-block">
            Frequently Asked Questions (FAQ)
          </span>
          <h2 className="font-sans font-extrabold text-3xl sm:text-4xl text-slate-900 dark:text-white tracking-tight animate-fade-in">
            Expert Answers to Dental Inquiries
          </h2>
          <p className="font-sans text-sm sm:text-md text-slate-500 dark:text-slate-400">
            Have questions about pricing, safety, insurance claims, or Invisalign? Read our verified guidelines below or chat with our digital AI assistant.
          </p>
        </div>

        {/* Dynamic Search Bar Bar */}
        <div className="relative max-w-xl mx-auto mb-10">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-slate-450 dark:text-slate-500 text-slate-400 pointer-events-none" />
          <input
            type="text"
            placeholder="Type keyword (e.g., insurance, whitening, emergency)..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-11 pr-4 py-3 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-150 dark:border-slate-800 text-xs text-slate-800 dark:text-white focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
          />
        </div>

        {/* FAQ Accordions List */}
        <div className="space-y-4 max-w-2xl mx-auto">
          {filteredFaqs.length > 0 ? (
            filteredFaqs.map((faq) => {
              const isOpen = openId === faq.id;
              return (
                <div
                  id={`faq-item-${faq.id}`}
                  key={faq.id}
                  className="rounded-2xl border border-slate-100 dark:border-slate-850 bg-slate-50/40 dark:bg-slate-900/30 overflow-hidden hover:border-blue-200/55 dark:hover:border-slate-800 transition-colors"
                >
                  {/* Button trigger */}
                  <button
                    onClick={() => toggleAccordion(faq.id)}
                    className="w-full p-5 text-left font-sans font-bold text-sm sm:text-md text-slate-800 dark:text-white flex items-center justify-between gap-4 cursor-pointer focus:outline-none select-none"
                  >
                    <span className="leading-snug">{faq.question}</span>
                    <div className="p-1 rounded-lg bg-white dark:bg-slate-800 flex-shrink-0 text-slate-500 dark:text-slate-400 shadow-sm border border-slate-100 dark:border-slate-800">
                      {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                    </div>
                  </button>

                  {/* Panel answers */}
                  {isOpen && (
                    <div className="px-5 pb-5 pt-1 text-slate-600 dark:text-slate-350 text-xs sm:text-sm leading-relaxed border-t border-slate-100 dark:border-slate-800/50 animate-fade-in text-left">
                      <p>{faq.answer}</p>
                    </div>
                  )}
                </div>
              );
            })
          ) : (
            <div className="text-center py-12 space-y-4 rounded-3xl border border-dashed border-slate-200 dark:border-slate-800 text-slate-400">
              <MessageCircleQuestion className="w-12 h-12 mx-auto text-slate-300" />
              <p className="font-sans text-xs sm:text-sm">
                No articles match search keyword. Ask Dr. Bright's Dental AI Chatbot down on the screen!
              </p>
            </div>
          )}
        </div>

      </div>
    </section>
  );
}
