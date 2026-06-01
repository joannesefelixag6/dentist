import { useState, FormEvent } from "react";
import { Linkedin, Twitter, Instagram, ArrowRight, CheckCircle2, AlertCircle, Sparkles, Phone, Mail, MapPin } from "lucide-react";

interface FooterProps {
  onScrollTo: (sectionId: string) => void;
}

export default function Footer({ onScrollTo }: FooterProps) {
  const [email, setEmail] = useState("");
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  const handleSubscribe = (e: FormEvent) => {
    e.preventDefault();
    setError("");

    if (!email) {
      setError("Please provide an email address.");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setError("Please provide a valid email address.");
      return;
    }

    // Process Mock Newsletter subscription
    setSuccess(true);
    setEmail("");
  };

  const footerLinks = [
    { name: "Home", id: "home" },
    { name: "About Clinic", id: "about" },
    { name: "Specialized Services", id: "services" },
    { name: "Before & After", id: "treatments" },
    { name: "Patient Stories", id: "testimonials" },
    { name: "FAQ Articles", id: "faq" },
    { name: "Contact Location", id: "contact" }
  ];

  const coreServices = [
    { name: "General Dentistry", id: "services" },
    { name: "Clinical Laser Whitening", id: "services" },
    { name: "Titanium Dental Implants", id: "services" },
    { name: "Invisalign Aligners", id: "services" },
    { name: "Cosmetic Veneers", id: "services" },
    { name: "Pain-Free Root Canals", id: "services" }
  ];

  return (
    <footer className="bg-slate-900 text-slate-300 pt-16 pb-12 overflow-hidden border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Columns Grid Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-8 pb-12 border-b border-slate-800">
          
          {/* Column 1: Clinic Logo & Info */}
          <div className="md:col-span-4 space-y-5 text-left">
            <div
              onClick={() => onScrollTo("home")}
              className="flex items-center gap-2.5 cursor-pointer group"
            >
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 to-cyan-400 flex items-center justify-center text-white shadow-md">
                <span className="font-extrabold text-lg tracking-wider">BS</span>
              </div>
              <div>
                <span className="font-sans font-extrabold text-md text-white group-hover:text-blue-400 transition-colors">
                  Bright Smile Dental
                </span>
                <span className="block text-[10px] font-mono tracking-widest text-cyan-400 font-bold uppercase leading-none">
                  Advanced Clinic
                </span>
              </div>
            </div>

            <p className="font-sans text-xs sm:text-sm text-slate-405 leading-relaxed">
              Serving our community with exceptional clinical treatments, elite technology, and warm care. We empower individuals to feel secure about their smiles.
            </p>

            {/* Social handles */}
            <div className="flex items-center gap-3 pt-2">
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                className="p-2 ml-[-4px] rounded-lg bg-slate-800 hover:bg-blue-600 text-slate-400 hover:text-white transition-all shadow-sm"
                aria-label="Bright Smile Dental LinkedIn Handle"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noreferrer"
                className="p-2 rounded-lg bg-slate-800 hover:bg-sky-500 text-slate-400 hover:text-white transition-all shadow-sm"
                aria-label="Bright Smile Dental Twitter Handle"
              >
                <Twitter className="w-4 h-4" />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="p-2 rounded-lg bg-slate-800 hover:bg-pink-500 text-slate-400 hover:text-white transition-all shadow-sm"
                aria-label="Bright Smile Dental Instagram Handle"
              >
                <Instagram className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="md:col-span-2 text-left space-y-4">
            <h4 className="font-sans font-bold text-xs uppercase tracking-widest text-white">
              Navigation
            </h4>
            <ul className="space-y-2.5">
              {footerLinks.map((link, i) => (
                <li key={i}>
                  <button
                    onClick={() => onScrollTo(link.id)}
                    className="font-sans text-xs sm:text-sm text-slate-400 hover:text-white transition-colors cursor-pointer"
                  >
                    {link.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Services */}
          <div className="md:col-span-2 text-left space-y-4">
            <h4 className="font-sans font-bold text-xs uppercase tracking-widest text-white">
              Treatments
            </h4>
            <ul className="space-y-2.5">
              {coreServices.map((srv, i) => (
                <li key={i}>
                  <button
                    onClick={() => onScrollTo(srv.id)}
                    className="font-sans text-xs sm:text-sm text-slate-400 hover:text-white transition-colors cursor-pointer"
                  >
                    {srv.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Newsletter Subscription */}
          <div className="md:col-span-4 text-left space-y-4">
            <h4 className="font-sans font-bold text-xs uppercase tracking-widest text-white">
              Our Smile Newsletter
            </h4>
            <p className="font-sans text-xs text-slate-400 leading-relaxed">
              Join over 2,000 active subscribers. Access elite oral hygiene tips, exclusive orthodontic pricing promotions, and clinic insights.
            </p>

            {success ? (
              <div className="p-3 rounded-xl bg-slate-800 text-emerald-400 border border-emerald-900/30 text-xs flex gap-2 items-center">
                <CheckCircle2 className="w-4 h-4 flex-shrink-0" />
                <span>Success: Joined our newsletter circles!</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="space-y-2" noValidate>
                <div className="relative flex items-center bg-slate-800 rounded-xl overflow-hidden focus-within:ring-2 focus-within:ring-blue-500/25">
                  <input
                    type="email"
                    placeholder="Enter email address..."
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-4 py-3 bg-transparent border-none text-xs text-white focus:outline-none placeholder-slate-500"
                  />
                  <button
                    type="submit"
                    className="px-4 py-3 bg-gradient-to-tr from-blue-600 to-cyan-500 text-white font-sans font-bold text-xs flex items-center justify-center gap-1 hover:opacity-95"
                    aria-label="Join dental clinic newsletter mailing list"
                  >
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
                {error && (
                  <div className="text-[10px] text-red-400 flex gap-1.5 items-center">
                    <AlertCircle className="w-3 h-3 flex-shrink-0" />
                    <span>{error}</span>
                  </div>
                )}
              </form>
            )}
          </div>

        </div>

        {/* Bottom copyright details */}
        <div className="pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-slate-500 text-center sm:text-left">
          <span>
            © 2026 Bright Smile Dental. All Rights Reserved.
          </span>
          
          <div className="flex items-center gap-4">
            <button onClick={() => onScrollTo("faq")} className="hover:text-slate-300">Privacy Policy</button>
            <span>•</span>
            <button onClick={() => onScrollTo("faq")} className="hover:text-slate-300">Teeth Care Terms</button>
          </div>
        </div>

      </div>
    </footer>
  );
}
