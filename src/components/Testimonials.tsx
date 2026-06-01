import { useState } from "react";
import { Star, ChevronLeft, ChevronRight, CheckCircle2, Quote } from "lucide-react";
import { TESTIMONIALS } from "../data";

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);

  const prevReview = () => {
    setActiveIndex((prev) => (prev === 0 ? TESTIMONIALS.length - 1 : prev - 1));
  };

  const nextReview = () => {
    setActiveIndex((prev) => (prev === TESTIMONIALS.length - 1 ? 0 : prev + 1));
  };

  const current = TESTIMONIALS[activeIndex];

  return (
    <section id="testimonials" className="py-20 bg-white dark:bg-slate-950 overflow-hidden relative">
      {/* Decorative Blur Backgrounds */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-[300px] h-[300px] rounded-full bg-blue-100/30 dark:bg-blue-900/5 blur-3xl pointer-events-none" />
      <div className="absolute top-1/2 right-0 -translate-y-1/2 w-[300px] h-[300px] rounded-full bg-cyan-100/30 dark:bg-cyan-900/5 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-xs font-mono font-bold tracking-widest text-blue-600 dark:text-cyan-400 uppercase bg-blue-50 dark:bg-blue-950/50 px-3 py-1.5 rounded-full inline-block">
            Patient Stories & Letters
          </span>
          <h2 className="font-sans font-extrabold text-3xl sm:text-4xl text-slate-900 dark:text-white tracking-tight">
            Loved & Trusted by 5,000+ Families
          </h2>
          <p className="font-sans text-sm sm:text-md text-slate-505 dark:text-slate-400">
            Read direct personal reviews describing how we transform oral hygiene routines, elevate teeth health, and handle appointments elegantly.
          </p>
        </div>

        {/* Carousel Container */}
        <div className="max-w-4xl mx-auto relative px-4">
          
          {/* Main Review Slide Card */}
          <div
            id={`testimonial-slide-${current.id}`}
            className="relative rounded-3xl p-8 sm:p-12 bg-slate-50 dark:bg-slate-900 border border-slate-100/50 dark:border-slate-800/80 shadow-xl transition-all duration-500 animate-fade-in text-left flex flex-col md:flex-row gap-8 items-center md:items-start"
          >
            {/* Absolute quote emblem */}
            <Quote className="absolute top-8 right-8 w-16 h-16 text-blue-200/40 dark:text-slate-800 pointer-events-none" />

            {/* Left side: Avatar details */}
            <div className="text-center flex-shrink-0 flex flex-col items-center">
              <div className="relative w-24 h-24 rounded-full overflow-hidden border-4 border-white dark:border-slate-800 shadow-md">
                <img
                  src={current.photoUrl}
                  alt={current.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Verified patient label */}
              {current.verified && (
                <span className="inline-flex items-center gap-1 mt-3 px-2.5 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400 text-[10px] font-bold tracking-wider uppercase">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Verified Patient</span>
                </span>
              )}
            </div>

            {/* Right side: Review values */}
            <div className="space-y-4 flex-grow">
              
              {/* Star Rating Section */}
              <div className="flex items-center gap-1">
                {Array.from({ length: current.rating }).map((_, i) => (
                  <Star key={i} className="w-4 h-4 text-amber-450 fill-amber-400 text-amber-400" />
                ))}
              </div>

              {/* Review text */}
              <blockquote className="font-sans font-medium text-slate-700 dark:text-slate-200 text-md sm:text-lg italic leading-relaxed">
                "{current.text}"
              </blockquote>

              {/* Patient Identity & specialty */}
              <div className="pt-4 border-t border-slate-200/55 dark:border-slate-800 flex justify-between items-center flex-wrap gap-2">
                <div>
                  <cite className="font-sans font-extrabold text-sm md:text-md text-slate-900 dark:text-white not-italic">
                    {current.name}
                  </cite>
                  <span className="block text-[11px] text-slate-400 mt-0.5">
                    Patient review date: {current.date}
                  </span>
                </div>
                
                <span className="text-[11px] font-semibold text-blue-600 dark:text-cyan-400 px-3 py-1 bg-blue-50 dark:bg-slate-800 rounded-lg">
                  Treatment: {current.treatmentReceived}
                </span>
              </div>

            </div>

          </div>

          {/* Navigation Arrows Row */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <button
              onClick={prevReview}
              className="p-3 rounded-xl bg-slate-50 dark:bg-slate-900 hover:bg-blue-600 hover:text-white text-slate-600 dark:text-slate-300 shadow-md transition-all cursor-pointer"
              aria-label="Previous patient story"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            {/* Indicator Dots */}
            <div className="flex items-center gap-1.5">
              {TESTIMONIALS.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActiveIndex(i)}
                  className={`h-2 rounded-full transition-all ${
                    activeIndex === i ? "w-6 bg-blue-600 dark:bg-cyan-400" : "w-2 bg-slate-200 dark:bg-slate-800"
                  }`}
                  aria-label={`Go to slide ${i + 1}`}
                />
              ))}
            </div>

            <button
              onClick={nextReview}
              className="p-3 rounded-xl bg-slate-50 dark:bg-slate-900 hover:bg-blue-600 hover:text-white text-slate-600 dark:text-slate-300 shadow-md transition-all cursor-pointer"
              aria-label="Next patient story"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

        </div>

        {/* Integration Callout */}
        <div className="text-center mt-12">
          <span className="text-xs text-slate-400 inline-flex items-center gap-2">
            <span>⭐️ Rating 4.9/5 based on 450+ </span>
            <span className="font-bold text-slate-800 dark:text-white">Google Reviews</span>
          </span>
        </div>

      </div>
    </section>
  );
}
