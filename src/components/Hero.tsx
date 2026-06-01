import { Calendar, PhoneCall, Sparkles, CheckCircle, Users, Award, ShieldCheck } from "lucide-react";

const heroImage = "/src/assets/images/hero_clinic_1780331756989.png";

interface HeroProps {
  onScrollTo: (sectionId: string) => void;
}

export default function Hero({ onScrollTo }: HeroProps) {
  const trustIndicators = [
    { icon: Users, val: "5,000+", label: "Happy Patients" },
    { icon: Award, val: "15+", label: "Years Experience" },
    { icon: ShieldCheck, val: "100%", label: "Certified Dentists" },
    { icon: Sparkles, val: "Latest", label: "Technology" }
  ];

  return (
    <section id="home" className="relative pt-24 pb-16 lg:pt-32 lg:pb-24 overflow-hidden bg-gradient-to-b from-blue-50/50 via-white to-transparent dark:from-slate-900 dark:via-slate-950 dark:to-transparent">
      {/* Absolute Decorative Blobs */}
      <div className="absolute top-0 right-0 -translate-y-12 translate-x-12 w-[350px] sm:w-[500px] h-[350px] sm:h-[500px] rounded-full bg-blue-200/30 dark:bg-blue-900/10 blur-[80px] sm:blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 translate-y-12 -translate-x-12 w-[300px] h-[300px] rounded-full bg-cyan-200/20 dark:bg-cyan-900/5 blur-[80px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column: Headline and CTAs */}
          <div className="lg:col-span-7 flex flex-col justify-center text-left space-y-6 sm:space-y-8">
            {/* Top Badge */}
            <div className="inline-flex self-start items-center gap-2 px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-950/50 border border-blue-100 dark:border-blue-900/50 text-blue-600 dark:text-cyan-400 font-sans font-semibold text-xs animate-fade-in">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Welcoming New Patients & Families</span>
            </div>

            {/* Main Headline */}
            <h1 className="font-sans font-extrabold text-4xl sm:text-5xl lg:text-6xl text-slate-900 dark:text-white leading-[1.1] tracking-tight">
              Exceptional Dental Care for a{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-blue-500 to-cyan-500 dark:from-blue-400 dark:to-cyan-400">
                Healthier, Brighter Smile
              </span>
            </h1>

            {/* Subheadline */}
            <p className="font-sans text-md sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl">
              Providing comprehensive dental care with advanced technology, experienced dentists, and personalized treatment plans for the whole family.
            </p>

            {/* CTA Buttons Row */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
              <button
                id="hero-book-cta"
                onClick={() => onScrollTo("booking")}
                className="px-8 py-4 rounded-2xl font-sans font-bold text-sm bg-gradient-to-r from-blue-600 via-blue-500 to-cyan-500 hover:from-blue-700 hover:to-cyan-600 text-white shadow-xl shadow-blue-500/25 dark:shadow-blue-900/40 hover:scale-[1.01] transition-all text-center flex items-center justify-center gap-2 cursor-pointer"
              >
                <Calendar className="w-4.5 h-4.5" />
                <span>Book Appointment</span>
              </button>
              
              <a
                href="tel:5551234567"
                className="px-8 py-4 rounded-2xl font-sans font-bold text-sm bg-white dark:bg-slate-800 text-slate-800 dark:text-white hover:text-blue-600 dark:hover:text-cyan-400 border border-slate-200 dark:border-slate-700 hover:border-blue-300 dark:hover:border-slate-600 shadow-md hover:scale-[1.01] transition-all text-center flex items-center justify-center gap-2"
              >
                <PhoneCall className="w-4.5 h-4.5" />
                <span>Call Now: (555) 123-4567</span>
              </a>
            </div>

            {/* Trust Indicator Grid */}
            <div className="pt-6 sm:pt-8 border-t border-slate-100 dark:border-slate-800/80">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
                {trustIndicators.map((item, idx) => (
                  <div key={idx} className="flex flex-col gap-1 text-left">
                    <div className="flex items-center gap-1.5">
                      <item.icon className="w-4 h-4 text-blue-500 dark:text-cyan-400" />
                      <span className="font-sans font-extrabold text-lg sm:text-xl text-slate-900 dark:text-white leading-none">
                        {item.val}
                      </span>
                    </div>
                    <span className="font-sans font-medium text-xs text-slate-500 dark:text-slate-400">
                      {item.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Hero Graphic */}
          <div className="lg:col-span-5 relative w-full flex items-center justify-center">
            {/* Soft decorative ring behind image */}
            <div className="absolute inset-0 bg-gradient-to-tr from-blue-500 to-cyan-400 rounded-3xl rotate-3 scale-[1.02] shadow-2xl shadow-blue-500/10 pointer-events-none" />
            
            <div className="relative rounded-3xl overflow-hidden shadow-2xl bg-white dark:bg-slate-900 ring-4 ring-white dark:ring-slate-800 w-full aspect-[4/3] sm:aspect-[16:9] lg:aspect-[4/3] object-cover transition-transform hover:rotate-1 hover:scale-[1.005] duration-500">
              <img
                src={heroImage}
                alt="Modern premium dental clinic with a smiling professional dentist"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover rounded-3xl"
              />
              
              {/* Overlay reassurance tag */}
              <div className="absolute bottom-4 left-4 right-4 p-4 rounded-xl bg-white/90 dark:bg-slate-900/95 backdrop-blur-md shadow-xl border border-white/20 dark:border-slate-800/50 flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-blue-100 dark:bg-teal-900/50 flex-shrink-0 flex items-center justify-center text-blue-600 dark:text-cyan-400">
                  <CheckCircle className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-sans font-bold text-xs text-slate-900 dark:text-white uppercase tracking-wider">
                    Advanced Digital Diagnostics
                  </h4>
                  <p className="font-sans text-[11px] text-slate-500 dark:text-slate-400 leading-tight">
                    Equipped with premium 3D intraoral scanners & low-radiation scans.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
