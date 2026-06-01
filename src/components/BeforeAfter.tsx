import { useState, useRef, MouseEvent, TouchEvent } from "react";
import { Sparkles, Calendar, ArrowRightLeft } from "lucide-react";
import { BEFORE_AFTER_ITEMS } from "../data";
import { BeforeAfterItem } from "../types";

export default function BeforeAfter() {
  const [activeCategory, setActiveCategory] = useState<"Whitening" | "Veneers" | "Orthodontics" | "Implants">("Whitening");
  const [sliderPosition, setSliderPosition] = useState(50); // percentage 0 - 100
  const containerRef = useRef<HTMLDivElement>(null);
  const isDragging = useRef(false);

  // Filter items based on active tab
  const activeItem: BeforeAfterItem = BEFORE_AFTER_ITEMS.find((item) => item.category === activeCategory) || BEFORE_AFTER_ITEMS[0];

  const handleMove = (clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderPosition(percentage);
  };

  const handleMouseMove = (e: MouseEvent) => {
    if (e.buttons === 1 || isDragging.current) {
      handleMove(e.clientX);
    }
  };

  const handleTouchMove = (e: TouchEvent) => {
    if (e.touches.length > 0) {
      handleMove(e.touches[0].clientX);
    }
  };

  const categories: Array<"Whitening" | "Veneers" | "Orthodontics" | "Implants"> = [
    "Whitening",
    "Veneers",
    "Orthodontics",
    "Implants"
  ];

  return (
    <section className="py-20 bg-white dark:bg-slate-950 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-4">
          <span className="text-xs font-mono font-bold tracking-widest text-blue-600 dark:text-cyan-400 uppercase bg-blue-50 dark:bg-blue-950/50 px-3 py-1.5 rounded-full inline-block">
            Smile Transformation Gallery
          </span>
          <h2 className="font-sans font-extrabold text-3xl sm:text-4xl text-slate-900 dark:text-white tracking-tight">
            Before & After Clinical Showcase
          </h2>
          <p className="font-sans text-sm sm:text-md text-slate-500 dark:text-slate-400">
            Drag the central slider handle left and right to inspect the stunning, natural results achieved by our skilled cosmetic dental team.
          </p>
        </div>

        {/* Tab Buttons Selection */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => {
                setActiveCategory(cat);
                setSliderPosition(50); // Reset position
              }}
              className={`px-5 py-2.5 rounded-full font-sans font-bold text-xs cursor-pointer transition-all ${
                activeCategory === cat
                  ? "bg-gradient-to-r from-blue-605 to-cyan-502 bg-blue-605 text-white shadow-md shadow-blue-500/15"
                  : "bg-slate-50 dark:bg-slate-900 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
              }`}
            >
              {cat} Restoration
            </button>
          ))}
        </div>

        {/* Dynamic Showcase Container */}
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          {/* Column Left: Visual Slider Tool */}
          <div className="lg:col-span-7 flex flex-col items-center">
            
            {/* Interactive Before & After Slider */}
            <div
              ref={containerRef}
              onMouseMove={handleMouseMove}
              onTouchMove={handleTouchMove}
              onMouseDown={() => {
                isDragging.current = true;
              }}
              onMouseUp={() => {
                isDragging.current = false;
              }}
              onTouchStart={() => {
                isDragging.current = true;
              }}
              onTouchEnd={() => {
                isDragging.current = false;
              }}
              className="relative w-full aspect-[4/3] rounded-3xl overflow-hidden shadow-xl border border-slate-100 dark:border-slate-800 select-none cursor-ew-resize bg-slate-100 dark:bg-slate-950"
            >
              {/* After Image (Right Side / Full Stack background) */}
              <img
                src={activeItem.afterImg}
                alt={`${activeItem.title} - After Treatment`}
                referrerPolicy="no-referrer"
                className="absolute inset-0 w-full h-full object-cover pointer-events-none"
              />
              <div className="absolute top-4 right-4 z-20 px-3 py-1 rounded-md bg-emerald-500/95 backdrop-blur-sm text-[10px] font-mono font-bold tracking-widest text-white uppercase shadow-md leading-none">
                After Clean
              </div>

              {/* Before Image (Left Side / Variable Width wrapper) */}
              <div
                className="absolute inset-y-0 left-0 w-full overflow-hidden z-10"
                style={{ width: `${sliderPosition}%` }}
              >
                <img
                  src={activeItem.beforeImg}
                  alt={`${activeItem.title} - Before Treatment`}
                  referrerPolicy="no-referrer"
                  className="absolute inset-y-0 left-0 w-full h-full object-cover pointer-events-none max-w-none"
                  style={{ width: containerRef.current ? containerRef.current.offsetWidth : "100%" }}
                />
                <div className="absolute top-4 left-4 z-20 px-3 py-1 rounded-md bg-amber-500/95 backdrop-blur-sm text-[10px] font-mono font-bold tracking-widest text-white uppercase shadow-md leading-none">
                  Before Treatment
                </div>
              </div>

              {/* Slider Partition Bar & Handle */}
              <div
                className="absolute inset-y-0 z-30 w-1 bg-white focus:outline-none pointer-events-none"
                style={{ left: `${sliderPosition}%` }}
              >
                <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-white text-slate-800 shadow-2xl flex items-center justify-center border-2 border-blue-500 hover:scale-105 transition-transform pointer-events-auto">
                  <ArrowRightLeft className="w-4.5 h-4.5 text-blue-600 font-bold" />
                </div>
              </div>
            </div>

            <p className="font-mono text-[10px] text-slate-400 dark:text-slate-500 tracking-wider mt-3">
              *Interactive: click or slide handle across image to compare
            </p>
          </div>

          {/* Column Right: Information about transformation */}
          <div className="lg:col-span-5 text-left space-y-6">
            <div className="space-y-2">
              <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-cyan-600 dark:text-cyan-400">
                True Patient Case Study
              </span>
              <h3 className="font-sans font-extrabold text-2xl text-slate-900 dark:text-white tracking-tight">
                {activeItem.title}
              </h3>
            </div>

            <div className="p-5 rounded-2xl bg-blue-50/30 dark:bg-slate-900/40 border border-blue-100/20 dark:border-slate-800/80">
              <p className="font-sans text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                {activeItem.description}
              </p>
            </div>

            {/* Case Highlight specs */}
            <div className="grid grid-cols-2 gap-4 pt-2">
              <div className="space-y-0.5">
                <span className="block text-[10px] font-bold uppercase tracking-wider text-slate-400 leading-none">
                  Completed On
                </span>
                <span className="font-sans font-bold text-xs text-slate-800 dark:text-white">
                  {activeItem.dateStr}
                </span>
              </div>
              <div className="space-y-0.5">
                <span className="block text-[10px] font-bold uppercase tracking-wider text-slate-400 leading-none">
                  Clinic Standard
                </span>
                <span className="font-sans font-bold text-xs text-emerald-500 dark:text-emerald-400 flex items-center gap-1">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Verified Result</span>
                </span>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
