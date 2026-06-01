import { useState } from "react";
import { Stethoscope, Sparkles, Smile, ShieldAlert, Activity, Layers, HeartPulse, Clock, DollarSign, Check, X, Calendar, ArrowRight } from "lucide-react";
import { SERVICES } from "../data";
import { Service } from "../types";

const iconMap: Record<string, any> = {
  Stethoscope,
  Sparkles,
  Smile,
  ShieldAlert,
  Activity,
  Layers,
  HeartPulse
};

interface ServicesProps {
  onScrollTo: (sectionId: string) => void;
}

export default function Services({ onScrollTo }: ServicesProps) {
  const [selectedService, setSelectedService] = useState<Service | null>(null);

  const getIcon = (name: string) => {
    const Component = iconMap[name];
    return Component ? <Component className="w-6 h-6" /> : <Stethoscope className="w-6 h-6" />;
  };

  const openServiceModal = (service: Service) => {
    setSelectedService(service);
  };

  const closeServiceModal = () => {
    setSelectedService(null);
  };

  return (
    <section id="services" className="py-20 bg-slate-50 dark:bg-slate-900/40 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-xs font-mono font-bold tracking-widest text-blue-600 dark:text-cyan-400 uppercase bg-blue-50 dark:bg-blue-950/50 px-3 py-1.5 rounded-full">
            Complete Dental Care
          </span>
          <h2 className="font-sans font-extrabold text-3xl sm:text-4xl text-slate-900 dark:text-white tracking-tight">
            Our Elite Clinical Services
          </h2>
          <p className="font-sans text-sm sm:text-md text-slate-500 dark:text-slate-400">
            Bright Smile Dental delivers modern procedures supported by experienced practitioners, gentle sedation, and strict hygiene protocols to assure complete clinical comfort.
          </p>
        </div>

        {/* Services Bento Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {SERVICES.map((item) => (
            <div
              id={`service-card-${item.id}`}
              key={item.id}
              className="group relative rounded-2xl p-6 sm:p-8 bg-white dark:bg-slate-950 border border-slate-100 dark:border-slate-800/80 shadow-md hover:shadow-xl dark:hover:shadow-blue-900/10 hover:translate-y-[-4px] transition-all duration-300 flex flex-col justify-between"
            >
              {/* Card Accent Top Line */}
              <div className="absolute top-0 left-0 w-full h-[3px] bg-gradient-to-r from-blue-500 to-cyan-400 rounded-t-2xl opacity-0 group-hover:opacity-100 transition-opacity" />

              <div>
                {/* Icon Circle */}
                <div className="w-12 h-12 rounded-xl bg-blue-50 dark:bg-blue-950/50 text-blue-600 dark:text-cyan-400 flex items-center justify-center mb-6 group-hover:bg-gradient-to-tr group-hover:from-blue-600 group-hover:to-cyan-400 group-hover:text-white transition-all duration-300">
                  {getIcon(item.iconName)}
                </div>

                {/* Service Tag */}
                {item.tag && (
                  <span className="inline-block text-[10px] font-bold uppercase tracking-wider text-cyan-600 dark:text-cyan-400 bg-cyan-50 dark:bg-cyan-950/30 px-2.5 py-1 rounded-md mb-3">
                    {item.tag}
                  </span>
                )}

                {/* Title */}
                <h3 className="font-sans font-extrabold text-lg text-slate-900 dark:text-white mb-2 tracking-tight group-hover:text-blue-600 dark:group-hover:text-cyan-400 transition-colors">
                  {item.title}
                </h3>

                {/* Short Description */}
                <p className="font-sans text-xs sm:text-sm text-slate-500 dark:text-slate-400 line-clamp-3 leading-relaxed mb-6">
                  {item.shortDescription}
                </p>
              </div>

              {/* Learn More Action Button */}
              <button
                onClick={() => openServiceModal(item)}
                className="w-full py-2.5 rounded-xl font-sans font-semibold text-xs text-blue-600 dark:text-cyan-400 hover:text-white bg-blue-50/50 dark:bg-slate-900 hover:bg-blue-600 dark:hover:bg-cyan-500 hover:shadow-md transition-all flex items-center justify-center gap-1.5 cursor-pointer border border-transparent hover:border-blue-500/20"
              >
                <span>Learn More Detail</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* SERVICE DETAILS MODAL (Glassmorphism Overlay) */}
      {selectedService && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop Blur */}
          <div
            className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm transition-opacity"
            onClick={closeServiceModal}
          />

          {/* Modal Box */}
          <div className="relative bg-white dark:bg-slate-950 rounded-3xl max-w-2xl w-full shadow-2xl border border-slate-100 dark:border-slate-800 overflow-hidden transform transition-all animate-scale-up z-10">
            {/* Top decorative gradient bar */}
            <div className="h-2 bg-gradient-to-r from-blue-600 via-blue-500 to-cyan-400" />

            {/* Close Button Button */}
            <button
              onClick={closeServiceModal}
              className="absolute top-5 right-5 p-2 rounded-xl bg-slate-50 dark:bg-slate-800 text-slate-500 dark:text-slate-400 hover:bg-red-50 hover:text-red-500 dark:hover:bg-red-950/50 transition-colors cursor-pointer"
              aria-label="Close modal content"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="p-6 sm:p-8 space-y-6">
              {/* Header Info */}
              <div className="flex items-start gap-4 pr-10">
                <div className="w-12 h-12 rounded-xl bg-blue-500 text-white flex items-center justify-center flex-shrink-0">
                  {getIcon(selectedService.iconName)}
                </div>
                <div>
                  <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-blue-500 dark:text-cyan-400">
                    Bright Smile Treatment
                  </span>
                  <h3 className="font-sans font-extrabold text-xl sm:text-2xl text-slate-900 dark:text-white tracking-tight">
                    {selectedService.title}
                  </h3>
                </div>
              </div>

              {/* Detailed Description */}
              <div className="space-y-4">
                <p className="font-sans text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {selectedService.longDescription}
                </p>

                {/* Benefits List */}
                <div className="bg-blue-50/40 dark:bg-slate-900/50 rounded-2xl p-4 sm:p-5 border border-blue-100/30 dark:border-slate-800">
                  <h4 className="font-sans font-bold text-xs text-slate-900 dark:text-white uppercase tracking-wider mb-3">
                    Treatment Advantages & Highlights:
                  </h4>
                  <ul className="grid sm:grid-cols-2 gap-2.5">
                    {selectedService.benefits.map((benefit, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-xs text-slate-600 dark:text-slate-300">
                        <Check className="w-4 h-4 text-emerald-500 flex-shrink-0 mt-0.5" />
                        <span>{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Technical / Structural Info Row */}
              <div className="grid grid-cols-2 gap-4 pt-4 border-t border-slate-100 dark:border-slate-800/80">
                <div className="flex items-center gap-2.5">
                  <div className="p-2 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                    <Clock className="w-4.5 h-4.5" />
                  </div>
                  <div>
                    <h5 className="font-sans text-[10px] font-bold text-slate-400 uppercase tracking-widest leading-none">
                      Avg Duration
                    </h5>
                    <span className="font-sans font-semibold text-xs text-slate-800 dark:text-white leading-relaxed">
                      {selectedService.duration}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-2.5">
                  <div className="p-2 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                    <DollarSign className="w-4.5 h-4.5" />
                  </div>
                  <div>
                    <h5 className="font-sans text-[10px] font-bold text-slate-400 uppercase tracking-widest leading-none">
                      Cost Estimate
                    </h5>
                    <span className="font-sans font-semibold text-xs text-slate-800 dark:text-white leading-relaxed">
                      {selectedService.costEstimate}
                    </span>
                  </div>
                </div>
              </div>

              {/* Action Buttons Row */}
              <div className="flex items-center justify-end gap-3 pt-2">
                <button
                  onClick={closeServiceModal}
                  className="px-5 py-2.5 rounded-xl font-sans font-bold text-xs text-slate-500 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
                >
                  Close
                </button>
                <button
                  onClick={() => {
                    closeServiceModal();
                    onScrollTo("booking");
                  }}
                  className="px-6 py-3 rounded-xl font-sans font-bold text-xs bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600 text-white shadow-lg shadow-blue-500/15 flex items-center gap-1.5 cursor-pointer"
                >
                  <Calendar className="w-4 h-4" />
                  <span>Book Treatment Now</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
