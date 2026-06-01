import { Service, Dentist, Testimonial, FAQItem, BeforeAfterItem } from "./types";

export const SERVICES: Service[] = [
  {
    id: "general",
    title: "General Dentistry",
    shortDescription: "Comprehensive routine dental exams, gentle professional cleaning, and custom preventative care for all ages.",
    longDescription: "Maintain a lifetime of shining oral health with our complete standard checkup suite. We provide highly thorough cleanings, mercury-free composite fillings, early cavity detection, state-of-the-art diagnostic digital radiography, and pediatric oral development monitoring.",
    iconName: "Stethoscope",
    benefits: [
      "Preventive plaque & calculus removal",
      "Mercury-free, tooth-colored aesthetic fillings",
      "Comprehensive digital oral cancer screening",
      "Strengthens tooth enamel with fluoride treatments"
    ],
    duration: "45 - 60 mins",
    costEstimate: "$120 - $250",
    tag: "Essential Care"
  },
  {
    id: "whitening",
    title: "Teeth Whitening",
    shortDescription: "Advanced single-session laser whitening and premium customized take-home whitening treatments.",
    longDescription: "Achieve stellar brightening of up to 8 shades in just 45 minutes with our clinically monitored Zoom! laser teeth whitening. We apply customized gum protection, dental-grade active hydrogen peroxide gel, and cure under safe wavelength light to eliminate deep stains from coffee, tea, and age.",
    iconName: "Sparkles",
    benefits: [
      "Up to 8 shades whiter in a single visit",
      "Gentle formulation with built-in desensitizers",
      "Includes personal custom touch-up tray",
      "Removes legacy yellowing & tobacco blemishes"
    ],
    duration: "60 mins",
    costEstimate: "$299 - $550",
    tag: "Aesthetic"
  },
  {
    id: "implants",
    title: "Dental Implants",
    shortDescription: "Premium permanent tooth replacements using titanium structures and computer-guided placement.",
    longDescription: "Restore natural chewing power and complete smile aesthetics with implantology services featuring premium dental porcelain zirconia crowns, bio-compatible pure titanium roots, and advanced 3D cone-beam pre-surgery modeling to ensure 99% long-term success.",
    iconName: "ShieldAlert",
    benefits: [
      "Indistinguishable from natural teeth in form & function",
      "Prevents bone loss and preserves facial structure",
      "No sliding or diet restrictions unlike dentures",
      "Designed to stand durable for a lifetime"
    ],
    duration: "2 - 3 sessions",
    costEstimate: "$1,500 - $3,500",
    tag: "Advanced Surg"
  },
  {
    id: "ortho",
    title: "Orthodontics & Invisalign",
    shortDescription: "Virtually invisible clear aligners and modern aesthetic ceramic braces to straighten teeth comfortably.",
    longDescription: "Redesign your bite alignment seamlessly using Invisalign clear aligners, customized individually through 3D iTero digital dental scans. Enjoy completely removable orthodontic appliances that don't restrict your food or make brushing stressful.",
    iconName: "Smile",
    benefits: [
      "Removable aligners for easy eating & brushing",
      "Aesthetic, virtually unnoticeable smile guide",
      "Shorter treatment duration than old metal braces",
      "Includes free custom night retainers"
    ],
    duration: "6 - 18 months",
    costEstimate: "$2,800 - $5,500",
    tag: "Best Seller"
  },
  {
    id: "cosmetic",
    title: "Cosmetic Veneers",
    shortDescription: "Custom handcrafted ultra-thin porcelain shells designed to correct spacing, chips, and discolorations.",
    longDescription: "Obtain a flawless, symmetrical Hollywood smile with ultra-durable, premium porcelain veneers. Handcrafted by master laboratory ceramicists, they are perfectly bonded to existing structures to solve crookedness, gap closures, or persistent staining.",
    iconName: "Smile",
    benefits: [
      "Creates flawless, instant smile symmetry",
      "Extremely resistant to future food staining",
      "Minimal, conservative tooth preparation",
      "Custom color matched for ultimate realism"
    ],
    duration: "2 sessions",
    costEstimate: "$800 - $1,500 per tooth",
    tag: "Premium"
  },
  {
    id: "root-canal",
    title: "Root Canal Therapy",
    shortDescription: "Completely pain-free, specialized endodontics to save natural teeth and relieve severe pulp pain.",
    longDescription: "Settle severe toothaches and protect roots from extractions. Using cutting-edge rotary endodontic technologies and microscopic vision, our dentists gently files, sanitizes, and seals the internal tooth root, capping it off with an aesthetic protective crown.",
    iconName: "Activity",
    benefits: [
      "Instantly stops severe throbbing dental pain",
      "Avoids the need for total tooth extractions",
      "Utilizes modern advanced local anesthesia",
      "Protects adjacent teeth from infection spread"
    ],
    duration: "1 - 2 sessions",
    costEstimate: "$600 - $1,200",
    tag: "Pain Relief"
  },
  {
    id: "veneers",
    title: "Porcelain Crowns & Bridge",
    shortDescription: "High-integrity zirconia and porcelain crowns to fortify damaged teeth and fill single-tooth gaps.",
    longDescription: "Rebuild structural teeth strength with custom porcelain-fused Zirconia crowns. We scan, shade-match, and custom fabricate highly secure caps that fit perfectly over fractured teeth, returning full chew capabilities with seamless cosmetic appearances.",
    iconName: "Layers",
    benefits: [
      "Reinforces severely cracked or weak teeth",
      "Natural pearlescent porcelain glaze finish",
      "Biocompatible materials prevent gum irritation",
      "Binds securely to restore jaw bite force"
    ],
    duration: "1 - 2 sessions",
    costEstimate: "$700 - $1,400",
    tag: "Restorative"
  },
  {
    id: "emergency",
    title: "Emergency Dental Care",
    shortDescription: "Instant, same-day appointments for acute dental emergencies, tooth fractures, to relieve trauma.",
    longDescription: "We prioritize emergency walk-ins. If you are experiencing a severe abscess, a tooth knocked clean out, facial swelling, or an intolerable toothache, our triage unit is available 24/7 to intervene, sedate comfortable, and restore functions immediately.",
    iconName: "HeartPulse",
    benefits: [
      "Guaranteed same-day urgent booking slots",
      "Immediate physical comfort & pain anesthesia",
      "Full trauma restoration and stabilization",
      "Active 24/7 emergency response support line"
    ],
    duration: "30 - 60 mins",
    costEstimate: "Varies (Diagnostic starts $99)",
    tag: "Immediate Triage"
  }
];

export const DENTISTS: Dentist[] = [
  {
    id: "dentist-1",
    name: "Dr. Sarah Jenkins, DDS",
    specialty: "Clinical Director & Lead Cosmetic Prosthodontist",
    education: "Columbia University College of Dental Medicine",
    experience: "16 Years Practice",
    photoUrl: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=400",
    bio: "Dr. Jenkins is a world-class authority on fully cosmetic dental restorations. Over her illustrious career, she has designed over 2,500 smile transformations using porcelain veneers, crowns, and advanced micro-aesthetics, earning her multiple regional dentist awards.",
    socialLinks: {
      linkedin: "https://linkedin.com",
      instagram: "https://instagram.com"
    },
    schedule: "Mon, Tue, Thu (8:00 AM - 5:00 PM)"
  },
  {
    id: "dentist-2",
    name: "Dr. Marcus Vance, DDS, MS",
    specialty: "Board Certified Implantologist & Oral Surgeon",
    education: "Harvard School of Dental Medicine",
    experience: "14 Years Practice",
    photoUrl: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=400",
    bio: "Specializing in reconstructive bone grafting and full-jaw restorations, Dr. Vance integrates digital 3D guidance to accomplish painless dental implant placements. He is an active researcher and frequent lecturer at dental health symposiums worldwide.",
    socialLinks: {
      linkedin: "https://linkedin.com",
      twitter: "https://twitter.com"
    },
    schedule: "Tue, Wed, Fri (9:00 AM - 6:00 PM)"
  },
  {
    id: "dentist-3",
    name: "Dr. Elena Rostova, DDS",
    specialty: "Specialist Orthodontist & Elite Invisalign Advisor",
    education: "NYU College of Dentistry",
    experience: "11 Years Practice",
    photoUrl: "https://images.unsplash.com/photo-1594824813573-246434e3b963?auto=format&fit=crop&q=80&w=400",
    bio: "Dr. Rostova works with children and adults to engineer flawless dental alignments. She is designated as a Diamond Elite Invisalign provider and focuses on painless orthodontic therapies that boost self-confidence and improve long-term oral posture.",
    socialLinks: {
      instagram: "https://instagram.com",
      twitter: "https://twitter.com"
    },
    schedule: "Mon, Wed, Thu (10:00 AM - 7:00 PM)"
  },
  {
    id: "dentist-4",
    name: "Dr. Kenji Tanaka, DDS",
    specialty: "General Dentistry & Emergency Care Specialist",
    education: "UCSF School of Dentistry",
    experience: "9 Years Experience",
    photoUrl: "https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&q=80&w=400",
    bio: "Passionate about gentle dental care and phobia relief, Dr. Tanaka excels in pain-free root canals and emergency stabilization. Patients review him highly for his exceptionally comforting manner and detailed step-by-step explanations.",
    socialLinks: {
      linkedin: "https://linkedin.com",
      instagram: "https://instagram.com"
    },
    schedule: "Mon, Wed, Fri, Sat (8:00 AM - 4:00 PM / Emergency On-call)"
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "t-1",
    name: "Catherine Holloway",
    rating: 5,
    text: "Absolutely stunning dental clinic! I spent years hiding my smile until Dr. Sarah Jenkins designed my porcelain veneers. She was exceptionally gentle, listened to every detail of my color preferences, and completed the placement with literally zero pain. Truly the standard for modern healthcare.",
    date: "May 12, 2026",
    photoUrl: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150",
    treatmentReceived: "Porcelain Veneers",
    verified: true
  },
  {
    id: "t-2",
    name: "Derrick Vance",
    rating: 5,
    text: "Having a terrible fear of dentist visits, I postponed a necessary dental implant for almost four years. Dr. Marcus Vance put me completely at ease. From the initial 3D scans to the implant setup, everything occurred seamlessly with state-of-the-art technology and no discomfort. Exceptional experience!",
    date: "April 28, 2026",
    photoUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150",
    treatmentReceived: "Dental Implant",
    verified: true
  },
  {
    id: "t-3",
    name: "Amanda Ruiz",
    rating: 5,
    text: "I completed my Invisalign treatment with Dr. Elena Rostova and the result has been beyond words. My teeth are perfectly straight and the clear aligners were so comfortable to wear in client meetings. The clinic staff is super polite, parking is always easy, and the glass interior feels like a luxury spa.",
    date: "May 20, 2026",
    photoUrl: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=150",
    treatmentReceived: "Invisalign Aligners",
    verified: true
  },
  {
    id: "t-4",
    name: "Gregory Ross",
    rating: 5,
    text: "Called them at 10 PM on a Thursday with an unbearable toothache from an infected root. Dr. Tanaka met me at the clinic at 8 AM the next morning, completed a stress-free root canal, and completely cured the pain. I cannot thank the team at Bright Smile Dental enough!",
    date: "May 25, 2026",
    photoUrl: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=150",
    treatmentReceived: "Emergency Root Canal",
    verified: true
  }
];

export const FAQS: FAQItem[] = [
  {
    id: "faq-1",
    question: "How often should I visit the dentist for cleanings?",
    answer: "For most patients, we recommend visiting Bright Smile Dental every 6 months for professional scaling, polish, and routine checkups. Patients with a history of gingivitis or specific periodontal histories might need more regular maintenance every 3 to 4 months.",
    category: "General"
  },
  {
    id: "faq-2",
    question: "Do you accept major dental insurance plans?",
    answer: "Yes, we accept all major dental PPO insurance plans (including Delta Dental, Aetna, Cigna, MetLife, United Healthcare, and Guardian). Our digital billing specialists handle all claim filings for you to maximize your eligible dental benefits.",
    category: "Insurance"
  },
  {
    id: "faq-3",
    question: "Is clinical teeth whitening safe for my enamel?",
    answer: "Absolutely. When directed under careful supervision, clinical laser whitening is 100% safe. We utilize advanced legal peroxide-based compounds containing calcium and phosphate ions that actively remineralize enamel as the gel lifts surface blemishes, resulting in zero structure damage and minimal post-care sensitivity.",
    category: "Cosmetic"
  },
  {
    id: "faq-4",
    question: "What steps should I take in a dental emergency?",
    answer: "If you experience severe oral pain, trauma, an fractured veneer, or a tooth gets knocked out, please call our 24/7 Priority Emergency Line at (555) 123-4567 Ext 9 immediately. Keep the knocked-out tooth in a small cup of cold milk and arrive at our office within 1 hour for the highest probability of biological re-implantation.",
    category: "Emergencies"
  },
  {
    id: "faq-5",
    question: "How long does Invisalign therapy typically take?",
    answer: "The average Invisalign tooth realignment takes between 6 to 18 months, depending on the severity of spacing or crowding. Patients must wear aligners for 20 to 22 hours per day, transitioning to new custom trays every 1-2 weeks under Dr. Rostova's active clinical monitoring.",
    category: "Treatments"
  }
];

export const BEFORE_AFTER_ITEMS: BeforeAfterItem[] = [
  {
    id: "ba-1",
    category: "Whitening",
    title: "Dual Laser Teeth Whitening",
    beforeImg: "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&q=80&w=600",
    afterImg: "https://images.unsplash.com/photo-1606811971618-4486d14f3f99?auto=format&fit=crop&q=80&w=600",
    description: "Eliminated deep coffee, red wine, and smoke discoloration in a comfortable, single-visit laser application.",
    dateStr: "March 2026"
  },
  {
    id: "ba-2",
    category: "Veneers",
    title: "Handcrafted Porcelain Veneers",
    beforeImg: "https://images.unsplash.com/photo-1513224502586-d1e602410265?auto=format&fit=crop&q=80&w=600",
    afterImg: "https://images.unsplash.com/photo-1598256989800-fe5f95da9787?auto=format&fit=crop&q=80&w=600",
    description: "Corrected asymmetrical front teeth, spacing gaps, and visible enamel chips using six custom-shaded lithium disilicate porcelain veneers.",
    dateStr: "April 2026"
  },
  {
    id: "ba-3",
    category: "Orthodontics",
    title: "Invisalign Clear Aligners alignment",
    beforeImg: "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&q=80&w=600",
    afterImg: "https://images.unsplash.com/photo-1606811971618-4486d14f3f99?auto=format&fit=crop&q=80&w=600",
    description: "Successfully treated moderate overcrowding and corrected a deep overbite over an 11-month invisible clear aligner progression.",
    dateStr: "January 2026"
  },
  {
    id: "ba-4",
    category: "Implants",
    title: "Full Arch Dental Restoration",
    beforeImg: "https://images.unsplash.com/photo-1513224502586-d1e602410265?auto=format&fit=crop&q=80&w=600",
    afterImg: "https://images.unsplash.com/photo-1598256989800-fe5f95da9787?auto=format&fit=crop&q=80&w=600",
    description: "Restored optimal chewing mechanics and premium smile aesthetics using high-grade titanium implants capped with Zirconia crowns.",
    dateStr: "May 2026"
  }
];
