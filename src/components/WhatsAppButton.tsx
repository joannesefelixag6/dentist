import { PhoneCall } from "lucide-react";

export default function WhatsAppButton() {
  const handleWhatsAppRedirect = () => {
    // Standard URL triggering WhatsApp Chat or phone directions safely
    window.open("https://wa.me/15551234567?text=Hello%2C%20I%20would%20like%20to%20inquire%20about%20dental%2520treatments%20at%20Bright%20Smile%20Dental.", "_blank", "noopener,noreferrer");
  };

  return (
    <button
      onClick={handleWhatsAppRedirect}
      className="fixed bottom-24 right-5 z-40 p-4 bg-emerald-500 hover:bg-emerald-600 text-white rounded-full shadow-2xl hover:scale-110 active:scale-95 transition-all flex items-center justify-center cursor-pointer group"
      aria-label="Contact clinic on WhatsApp"
    >
      {/* Decorative tooltip label */}
      <span className="absolute right-full mr-3 px-3 py-1.5 rounded-lg bg-slate-900/90 text-white text-[10px] font-bold tracking-wider uppercase opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap shadow-md pointer-events-none">
        Chat via WhatsApp
      </span>
      <PhoneCall className="w-5 h-5" />
    </button>
  );
}
