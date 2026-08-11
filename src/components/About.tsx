import { Award, ShieldAlert, CheckCircle, Flame, Server, Sparkles } from "lucide-react";

const clinicLobby = "/src/assets/images/bright_smile_clinic_1786448472410.jpg";

export default function About() {
  const specs = [
    { title: "3D Intraoral iTero Scanner", desc: "Digital tooth scans with zero discomfort. Enables complete orthodontic and veneer accuracy mapping." },
    { title: "Low-Radiation Digital X-Rays", desc: "Captures structural jawbone imaging with 90% less radiation than traditional systems." },
    { title: "Laser Teeth Whitening systems", desc: "High-efficacy, cold-wavelength medical lasers that instantly lift discolourations safely." },
    { title: "Ultraviolet-C Sterilization Labs", desc: "Hospital grade sterilizers verifying that every tool exceeds OSHA and ADA hygiene guidelines." }
  ];

  const badges = [
    "American Dental Association (ADA)",
    "AACD Cosmetic Dentistry Accreditation",
    "ISO 9001 Hygienic Hospital Standard",
    "Invisalign Diamond Elite Certified"
  ];

  return (
    <section id="about" className="py-20 bg-white dark:bg-slate-950 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Side: Generated Lobby Image + Highlights */}
          <div className="lg:col-span-5 relative">
            <div className="absolute top-0 left-0 -translate-x-6 -translate-y-6 w-32 h-32 rounded-full bg-cyan-200/30 blur-2xl pointer-events-none" />
            
            {/* Main Picture Wrap */}
            <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 group">
              <img
                src={clinicLobby}
                alt="Bespoke luxury reception of Bright Smile Dental, illustrating modern design standards"
                referrerPolicy="no-referrer"
                className="w-full object-cover aspect-[4/3] group-hover:scale-105 transition-transform duration-700"
              />

              {/* Float Experience Highlight Box */}
              <div className="absolute top-4 right-4 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md px-4 py-3.5 rounded-2xl shadow-xl flex items-center gap-3 border border-white/20 dark:border-slate-800/80">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 to-cyan-400 text-white flex items-center justify-center font-black text-sm">
                  15+
                </div>
                <div>
                  <h4 className="font-sans font-extrabold text-xs text-slate-850 dark:text-white leading-none mb-1">
                    Years Elite Practice
                  </h4>
                  <p className="font-sans text-[10px] text-slate-505 dark:text-slate-400">
                    Trusted Healthcare Lead
                  </p>
                </div>
              </div>

              {/* Accreditation Stamp Overlay */}
              <div className="absolute bottom-4 left-4 right-4 bg-gradient-to-r from-blue-900/90 to-cyan-950/90 backdrop-blur-md p-4 rounded-xl border border-white/10 flex items-center gap-3">
                <Award className="w-8 h-8 text-cyan-450 dark:text-cyan-400 flex-shrink-0 animate-pulse" />
                <div>
                  <span className="text-[9px] font-mono tracking-widest text-cyan-420 font-bold uppercase leading-none block mb-0.5">
                    Clinical Standard
                  </span>
                  <h4 className="font-sans font-bold text-xs text-white">
                    ADA & OSHA Compliant Clinic
                  </h4>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side: Copywriting & Showcases */}
          <div className="lg:col-span-7 flex flex-col justify-center space-y-6">
            <div className="space-y-3">
              <span className="text-xs font-mono font-bold tracking-widest text-blue-600 dark:text-cyan-400 uppercase bg-blue-50 dark:bg-blue-950/50 px-3 py-1.5 rounded-full inline-block">
                Our Clinic Philosophy & Core
              </span>
              <h2 className="font-sans font-extrabold text-3xl sm:text-4xl text-slate-900 dark:text-white tracking-tight">
                Your Trusted Dental Partner
              </h2>
            </div>

            <p className="font-sans text-sm sm:text-md text-slate-600 dark:text-slate-300 leading-relaxed">
              We provide high-quality dental care using the latest technology and personalized treatment plans designed to keep your smile healthy and beautiful. Our practitioners focus on establishing comfortable, trust-fueled relationships with patients, removing all dental anxiety.
            </p>

            {/* Certifications Badge Container */}
            <div className="pt-2">
              <h4 className="font-sans font-bold text-xs text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-3">
                Accreditations & Dental Certifications:
              </h4>
              <div className="flex flex-wrap gap-2">
                {badges.map((b, idx) => (
                  <span
                    key={idx}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-800 font-sans text-xs text-slate-600 dark:text-slate-300"
                  >
                    <CheckCircle className="w-3.5 h-3.5 text-blue-600 dark:text-cyan-400 flex-shrink-0" />
                    <span>{b}</span>
                  </span>
                ))}
              </div>
            </div>

            {/* Micro Equipment Accordion / Showcase Grid */}
            <div className="pt-4 border-t border-slate-100 dark:border-slate-850">
              <h4 className="font-sans font-bold text-xs text-slate-900 dark:text-white uppercase tracking-wider mb-4 flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-blue-500" />
                <span>Modern Equipment Showcase:</span>
              </h4>
              <div className="grid sm:grid-cols-2 gap-4">
                {specs.map((item, idx) => (
                  <div key={idx} className="p-4 rounded-xl bg-blue-50/20 dark:bg-slate-900/30 border border-blue-50/30 dark:border-slate-800/50 hover:bg-white dark:hover:bg-slate-900 hover:shadow-md transition-all duration-300">
                    <h5 className="font-sans font-bold text-xs text-slate-900 dark:text-white mb-1.5">
                      {item.title}
                    </h5>
                    <p className="font-sans text-[11px] sm:text-xs text-slate-500 dark:text-slate-400 leading-normal">
                      {item.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
