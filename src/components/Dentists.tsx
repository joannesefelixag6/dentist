import { Linkedin, Twitter, Instagram, GraduationCap, CalendarDays } from "lucide-react";
import { DENTISTS } from "../data";

export default function Dentists() {
  return (
    <section className="py-20 bg-slate-50 dark:bg-slate-900/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-xs font-mono font-bold tracking-widest text-blue-600 dark:text-cyan-400 uppercase bg-blue-50 dark:bg-blue-950/50 px-3 py-1.5 rounded-full inline-block">
            Our Dental Experts
          </span>
          <h2 className="font-sans font-extrabold text-3xl sm:text-4xl text-slate-900 dark:text-white tracking-tight">
            Meet Our Exceptional Dentists
          </h2>
          <p className="font-sans text-sm sm:text-md text-slate-500 dark:text-slate-400">
            Learn more about our prestigious oral surgeons, cosmetic restoration artists, and expert orthodontists dedicated to building healthy smiles.
          </p>
        </div>

        {/* Dentists Profiles Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {DENTISTS.map((dentist) => (
            <div
              id={`dentist-profile-${dentist.id}`}
              key={dentist.id}
              className="group relative bg-white dark:bg-slate-950 rounded-3xl border border-slate-100 dark:border-slate-800/80 shadow-md hover:shadow-xl dark:hover:shadow-cyan-900/10 overflow-hidden transform hover:translate-y-[-4px] transition-all duration-300 flex flex-col justify-between"
            >
              {/* Photo Wraps */}
              <div className="relative aspect-[3/4] overflow-hidden bg-slate-100 dark:bg-slate-900">
                <img
                  src={dentist.photoUrl}
                  alt={dentist.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                />

                {/* Social media links floating overlay */}
                <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-3 translate-y-6 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 z-10">
                  {dentist.socialLinks.linkedin && (
                    <a
                      href={dentist.socialLinks.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-10 h-10 rounded-xl bg-white/95 text-blue-600 hover:bg-blue-600 hover:text-white flex items-center justify-center shadow-lg hover:scale-105 transition-all"
                      aria-label={`${dentist.name} LinkedIn Profile`}
                    >
                      <Linkedin className="w-4.5 h-4.5" />
                    </a>
                  )}
                  {dentist.socialLinks.twitter && (
                    <a
                      href={dentist.socialLinks.twitter}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-10 h-10 rounded-xl bg-white/95 text-sky-500 hover:bg-sky-500 hover:text-white flex items-center justify-center shadow-lg hover:scale-105 transition-all"
                      aria-label={`${dentist.name} Twitter Profile`}
                    >
                      <Twitter className="w-4.5 h-4.5" />
                    </a>
                  )}
                  {dentist.socialLinks.instagram && (
                    <a
                      href={dentist.socialLinks.instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-10 h-10 rounded-xl bg-white/95 text-pink-500 hover:bg-pink-500 hover:text-white flex items-center justify-center shadow-lg hover:scale-105 transition-all"
                      aria-label={`${dentist.name} Instagram Profile`}
                    >
                      <Instagram className="w-4.5 h-4.5" />
                    </a>
                  )}
                </div>
              </div>

              {/* Dentist Metadata */}
              <div className="p-6 text-left space-y-4 flex-grow flex flex-col justify-between">
                <div className="space-y-1.5">
                  <h3 className="font-sans font-extrabold text-md md:text-lg text-slate-900 dark:text-white tracking-tight leading-tight">
                    {dentist.name}
                  </h3>
                  <span className="block text-xs font-semibold text-blue-600 dark:text-cyan-400">
                    {dentist.specialty}
                  </span>
                </div>

                <p className="font-sans text-[11px] sm:text-xs text-slate-500 dark:text-slate-400 line-clamp-3 leading-relaxed">
                  {dentist.bio}
                </p>

                {/* Training and schedules details */}
                <div className="space-y-2 pt-3 border-t border-slate-100 dark:border-slate-800/85">
                  <div className="flex items-center gap-2 text-[11px] text-slate-600 dark:text-slate-300">
                    <GraduationCap className="w-4 h-4 text-blue-500 flex-shrink-0" />
                    <span className="truncate" title={dentist.education}>{dentist.education}</span>
                  </div>
                  <div className="flex items-center gap-2 text-[11px] text-slate-600 dark:text-slate-300">
                    <CalendarDays className="w-4 h-4 text-blue-500 flex-shrink-0" />
                    <span className="truncate">{dentist.schedule}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
