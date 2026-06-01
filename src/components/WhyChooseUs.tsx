import { Award, Heart, Cpu, DollarSign, Calendar, Flame, Eye, Sparkles } from "lucide-react";

export default function WhyChooseUs() {
  const features = [
    {
      icon: Award,
      title: "Experienced Dental Team",
      desc: "Our board-certified dental practitioners hold degrees from leading institutions (Columbia, Harvard, NYU) and accumulate over 15+ years of clinical practice.",
      accent: "from-blue-500 to-indigo-500"
    },
    {
      icon: Heart,
      title: "Pain-Free Treatments",
      desc: "We integrate gentle sedation protocols, state-of-the-art dental-vibe appliances, and comfortable topical numbing gels to prevent any clinical discomfort.",
      accent: "from-emerald-500 to-teal-500"
    },
    {
      icon: Cpu,
      title: "Advanced Technology",
      desc: "From 3D intraoral panoramic scanners to precise computer-guided laser tooth procedures, we deliver shorter visits and vastly higher clinical accuracy.",
      accent: "from-purple-500 to-pink-500"
    },
    {
      icon: DollarSign,
      title: "Affordable & Transparent Pricing",
      desc: "We accept all major PPO insurances, provide interest-free monthly installment programs, and ensure detailed price disclosures upfront before starting.",
      accent: "from-amber-500 to-orange-500"
    },
    {
      icon: Calendar,
      title: "Flexible Scheduling",
      desc: "We offer late night slots, Saturday appointments, and simple real-time digital calendar adjustments to match active familial and work routines.",
      accent: "from-sky-500 to-cyan-500"
    },
    {
      icon: Flame,
      title: "Emergency Care Always On-Call",
      desc: "Chipped tooth, missing root, or severe pain? Access our priority triage line 24/7. We guarantee urgent same-day emergency sessions.",
      accent: "from-red-500 to-rose-500"
    }
  ];

  return (
    <section id="treatments" className="py-20 bg-slate-50 dark:bg-slate-900/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-xs font-mono font-bold tracking-widest text-blue-600 dark:text-cyan-400 uppercase bg-blue-50 dark:bg-blue-950/50 px-3 py-1.5 rounded-full inline-block">
            Why Bright Smile Dental
          </span>
          <h2 className="font-sans font-extrabold text-3xl sm:text-4xl text-slate-900 dark:text-white tracking-tight">
            Setting the Benchmark in Patient Trust
          </h2>
          <p className="font-sans text-sm sm:text-md text-slate-505 dark:text-slate-400">
            Our devotion spans beyond simple checkups. We combine clinical excellence, state-of-the-art tech, and authentic comfort to rewrite the perception of dental care.
          </p>
        </div>

        {/* Feature Cards Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {features.map((item, idx) => (
            <div
              key={idx}
              className="group relative rounded-2xl p-6 sm:p-8 bg-white dark:bg-slate-950 border border-slate-100 dark:border-slate-800/80 shadow-md hover:shadow-xl hover:translate-y-[-2px] transition-all duration-300"
            >
              <div className="flex items-start gap-4">
                {/* Icon Circle with dynamic color glow */}
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-white bg-gradient-to-tr ${item.accent} shadow-md flex-shrink-0 group-hover:scale-105 transition-transform`}>
                  <item.icon className="w-5.5 h-5.5" />
                </div>

                <div className="space-y-2 text-left">
                  <h3 className="font-sans font-extrabold text-md md:text-lg text-slate-900 dark:text-white tracking-tight">
                    {item.title}
                  </h3>
                  <p className="font-sans text-xs sm:text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
