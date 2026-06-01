import { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Services from "./components/Services";
import WhyChooseUs from "./components/WhyChooseUs";
import BeforeAfter from "./components/BeforeAfter";
import Dentists from "./components/Dentists";
import Testimonials from "./components/Testimonials";
import AppointmentForm from "./components/AppointmentForm";
import FAQ from "./components/FAQ";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import ChatBot from "./components/ChatBot";
import WhatsAppButton from "./components/WhatsAppButton";

export default function App() {
  const [isDarkMode, setIsDarkMode] = useState(false);

  // Sync isDarkMode with document element class
  useEffect(() => {
    const root = window.document.documentElement;
    if (isDarkMode) {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
  }, [isDarkMode]);

  const toggleDarkMode = () => {
    setIsDarkMode(!isDarkMode);
  };

  const handleScrollTo = (sectionId: string) => {
    const sectionMap: Record<string, string> = {
      home: "home",
      about: "about",
      services: "services",
      treatments: "treatments",
      testimonials: "testimonials",
      faq: "faq",
      contact: "contact",
      booking: "booking"
    };

    const targetId = sectionMap[sectionId] || sectionId;
    const element = document.getElementById(targetId);
    if (element) {
      // Offset scroll slightly for sticky header
      const headerOffset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-100 transition-colors duration-300 antialiased font-sans">
      
      {/* Dynamic Sticky Header Navigation */}
      <Navbar
        isDarkMode={isDarkMode}
        toggleDarkMode={toggleDarkMode}
        onScrollTo={handleScrollTo}
      />

      {/* Main Sections Stack */}
      <main className="relative">
        <Hero onScrollTo={handleScrollTo} />
        <About />
        <Services onScrollTo={handleScrollTo} />
        <WhyChooseUs />
        <BeforeAfter />
        <Dentists />
        <Testimonials />
        <AppointmentForm />
        <FAQ />
        <Contact />
      </main>

      {/* Footer Branding Links */}
      <Footer onScrollTo={handleScrollTo} />

      {/* FLOATING ACTION UTILITIES */}
      <WhatsAppButton />
      <ChatBot />

    </div>
  );
}
