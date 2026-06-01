export interface Service {
  id: string;
  title: string;
  shortDescription: string;
  longDescription: string;
  iconName: string;
  benefits: string[];
  duration: string;
  costEstimate: string;
  tag?: string;
}

export interface Dentist {
  id: string;
  name: string;
  specialty: string;
  education: string;
  experience: string;
  photoUrl: string;
  bio: string;
  socialLinks: {
    twitter?: string;
    linkedin?: string;
    instagram?: string;
  };
  schedule: string;
}

export interface Testimonial {
  id: string;
  name: string;
  rating: number;
  text: string;
  date: string;
  photoUrl: string;
  treatmentReceived: string;
  verified: boolean;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: "General" | "Insurance" | "Treatments" | "Emergencies" | "Cosmetic";
}

export interface BeforeAfterItem {
  id: string;
  category: "Whitening" | "Veneers" | "Orthodontics" | "Implants";
  title: string;
  beforeImg: string;
  afterImg: string;
  description: string;
  dateStr: string;
}

export interface Appointment {
  id?: string;
  name: string;
  email: string;
  phone: string;
  service: string;
  date: string;
  time: string;
  message?: string;
  emergency?: boolean;
}
