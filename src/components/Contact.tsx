import { MapPin, Phone, Mail, Clock, ShieldCheck, Compass, Send } from "lucide-react";

export default function Contact() {
  const contacts = [
    {
      icon: MapPin,
      title: "Clinic Location",
      lines: ["120 Sparkle Avenue, Suite 400", "Dental Plaza, New York, NY 10001"],
      desc: "Get directions: Near Sparkle Central subway line 4"
    },
    {
      icon: Phone,
      title: "Contact Coordinates",
      lines: ["Primary: (555) 123-4567", "Emergency: (555) 123-4567 Ext 9"],
      desc: "24/7 Priority Emergency Support on-call"
    },
    {
      icon: Mail,
      title: "Email Channels",
      lines: ["General Inquiry: care@brightsmiledental.com", "Administrative: contact@brightsmiledental.com"],
      desc: "Avg response rate: under 2 hours"
    },
    {
      icon: Clock,
      title: "Opening Hours",
      lines: ["Mon - Fri: 8:00 AM – 7:00 PM", "Saturday: 9:00 AM – 4:00 PM"],
      desc: "Sunday: Closed (Emergency triage active)"
    }
  ];

  return (
    <section id="contact" className="py-20 bg-slate-50 dark:bg-slate-900/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-xs font-mono font-bold tracking-widest text-blue-600 dark:text-cyan-400 uppercase bg-blue-50 dark:bg-blue-950/50 px-3 py-1.5 rounded-full inline-block">
            Connect With Us
          </span>
          <h2 className="font-sans font-extrabold text-3xl sm:text-4xl text-slate-900 dark:text-white tracking-tight">
            Plan Your Clinical Visit Today
          </h2>
          <p className="font-sans text-sm sm:text-md text-slate-550 dark:text-slate-400">
            Have questions or require custom support coordinates? Choose a communication channel below, visit our physical facility, or consult the interactive map.
          </p>
        </div>

        {/* Contact info grid & Embedded Google Map container */}
        <div className="grid lg:grid-cols-12 gap-12 items-stretch">
          
          {/* Column Left: Contact Info cards */}
          <div className="lg:col-span-5 grid sm:grid-cols-2 lg:grid-cols-1 gap-6">
            {contacts.map((c, i) => (
              <div
                key={i}
                className="p-5 sm:p-6 rounded-2xl bg-white dark:bg-slate-950 border border-slate-100 dark:border-slate-800 shadow-md flex items-start gap-4 text-left hover:shadow-lg hover:translate-y-[-1px] transition-all"
              >
                <div className="w-10 h-10 rounded-xl bg-blue-50 dark:bg-blue-950/50 text-blue-600 dark:text-cyan-400 flex items-center justify-center flex-shrink-0">
                  <c.icon className="w-5 h-5" />
                </div>
                <div className="space-y-1">
                  <h3 className="font-sans font-extrabold text-xs sm:text-sm text-slate-900 dark:text-white uppercase tracking-wider">
                    {c.title}
                  </h3>
                  {c.lines.map((ln, idx) => (
                    <p key={idx} className="font-sans text-xs sm:text-sm text-slate-700 dark:text-slate-300 font-medium">
                      {ln}
                    </p>
                  ))}
                  <p className="font-sans text-[10px] text-slate-450 dark:text-slate-500 font-mono">
                    {c.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Column Right: Elegant Actual Maps Embed Wrapper */}
          <div className="lg:col-span-7 relative min-h-[350px] lg:min-h-[450px]">
            {/* Soft backdrop glow */}
            <div className="absolute inset-0 bg-blue-500/10 rounded-3xl rotate-1 scale-[1.01] pointer-events-none" />
            
            <div className="relative w-full h-full rounded-3xl overflow-hidden shadow-xl border border-slate-150 dark:border-slate-800 bg-slate-100 dark:bg-slate-950">
              <iframe
                title="Bright Smile Dental Map Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3022.4276708453535!2d-73.98731368459381!3d40.75122297932822!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c259a9b3117469%3A0xd134e199a405a163!2sEmpire%20State%20Building!5e0!3m2!1sen!2s!4v1622549999000!5m2!1sen!2s"
                width="100%"
                height="100%"
                style={{ border: 0, minHeight: "350px", height: "100%" }}
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer"
              />

              {/* Float helper directions box */}
              <div className="absolute bottom-4 left-4 right-4 p-4 rounded-xl bg-white/95 dark:bg-slate-900/95 backdrop-blur-md shadow-lg border border-white/20 dark:border-slate-800/80 flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-blue-500 text-white flex items-center justify-center flex-shrink-0 animate-pulse">
                  <Compass className="w-5 h-5 animate-spin-slow" />
                </div>
                <div>
                  <h4 className="font-sans font-bold text-xs text-slate-900 dark:text-white uppercase leading-none mb-1">
                    Free Parking validation
                  </h4>
                  <p className="font-sans text-[11px] text-slate-500 dark:text-slate-400">
                    We provide validation for Sparkle Mall parking structure (across the avenue).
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
