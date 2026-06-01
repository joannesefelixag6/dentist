import { useState, ChangeEvent, FormEvent } from "react";
import { CalendarDays, Clock, User, Mail, Phone, MessageSquare, AlertCircle, CheckCircle, Sparkles } from "lucide-react";
import { SERVICES } from "../data";
import { Appointment } from "../types";

export default function AppointmentForm() {
  const [formData, setFormData] = useState<Appointment>({
    name: "",
    email: "",
    phone: "",
    service: "",
    date: "",
    time: "",
    message: "",
    emergency: false
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionSuccess, setSubmissionSuccess] = useState<any | null>(null);

  // Get tomorrows date string for min date (disable past dates)
  const getMinDateString = () => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    return tomorrow.toISOString().split("T")[0];
  };

  const validateField = (name: string, value: string) => {
    let errorMsg = "";
    if (name === "name") {
      if (!value.trim()) errorMsg = "Full name is required.";
      else if (value.trim().length < 3) errorMsg = "Name must be at least 3 characters.";
    } else if (name === "email") {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!value) errorMsg = "Email address is required.";
      else if (!emailRegex.test(value)) errorMsg = "Please enter a valid email address.";
    } else if (name === "phone") {
      const phoneRegex = /^\+?[\d\s-]{7,15}$/;
      if (!value) errorMsg = "Phone number is required.";
      else if (!phoneRegex.test(value)) errorMsg = "Please enter a valid phone number.";
    } else if (name === "service") {
      if (!value) errorMsg = "Please select a dental service.";
    } else if (name === "date") {
      if (!value) errorMsg = "Preferred appointment date is required.";
    } else if (name === "time") {
      if (!value) errorMsg = "Preferred appointment time is required.";
    }
    return errorMsg;
  };

  const handleInputChange = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    
    let finalValue: any = value;
    if (type === "checkbox") {
      finalValue = (e.target as HTMLInputElement).checked;
    }

    setFormData((prev) => ({
      ...prev,
      [name]: finalValue
    }));

    // Real-time error validation
    const errorMsg = validateField(name, type === "checkbox" ? "" : value);
    setErrors((prev) => ({
      ...prev,
      [name]: errorMsg
    }));
  };

  const handleFormSubmit = async (e: FormEvent) => {
    e.preventDefault();

    // Validate all fields
    const formErrors: Record<string, string> = {};
    Object.keys(formData).forEach((key) => {
      if (key !== "message" && key !== "emergency") {
        const value = (formData as any)[key] as string;
        const err = validateField(key, value);
        if (err) {
          formErrors[key] = err;
        }
      }
    });

    if (Object.keys(formErrors).length > 0) {
      setErrors(formErrors);
      // Auto scroll to first error
      const firstErrKey = Object.keys(formErrors)[0];
      const el = document.getElementsByName(firstErrKey)[0];
      if (el) el.focus();
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch("/api/appointments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData)
      });

      const result = await response.json();
      if (response.ok && result?.success) {
        setSubmissionSuccess(result.appointment);
        
        // Save to browser localStorage to persist client appointments list
        const clientAppts = JSON.parse(localStorage.getItem("bright_smile_appointments") || "[]");
        clientAppts.push(result.appointment);
        localStorage.setItem("bright_smile_appointments", JSON.stringify(clientAppts));
        
        // Reset form
        setFormData({
          name: "",
          email: "",
          phone: "",
          service: "",
          date: "",
          time: "",
          message: "",
          emergency: false
        });
        setErrors({});
      } else {
        setErrors({ submit: result.error || "Failed to catalog session. Please try again." });
      }
    } catch (err: any) {
      setErrors({ submit: "Active connection failed. Please double-check network coordinates or try again." });
    } finally {
      setIsSubmitting(false);
    }
  };

  const availableHours = [
    "08:30 AM", "09:30 AM", "10:30 AM", "11:30 AM",
    "01:30 PM", "02:30 PM", "03:30 PM", "04:30 PM", "05:30 PM"
  ];

  return (
    <section id="booking" className="py-20 bg-gradient-to-br from-blue-500/10 via-white to-blue-500/5 dark:from-slate-900/40 dark:via-slate-950 dark:to-slate-950">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Container wrap */}
        <div className="rounded-3xl shadow-xl bg-white dark:bg-slate-900 border border-slate-150 dark:border-slate-800 overflow-hidden">
          <div className="grid md:grid-cols-12">
            
            {/* Column Left: Visual Callout info */}
            <div className="md:col-span-5 bg-gradient-to-br from-blue-600 via-blue-500 to-cyan-500 p-8 text-white text-left flex flex-col justify-between relative overflow-hidden">
              {/* Abs elements */}
              <div className="absolute top-0 right-0 w-32 h-32 rounded-full bg-white/10 blur-xl pointer-events-none" />
              
              <div className="space-y-6 relative z-10">
                <span className="text-[10px] font-mono tracking-widest uppercase bg-white/20 px-3 py-1.5 rounded-full inline-block font-extrabold text-white">
                  Schedule Online
                </span>
                <h3 className="font-sans font-extrabold text-2xl lg:text-3xl leading-tight tracking-tight">
                  Seamless Dental Planning
                </h3>
                <p className="font-sans text-xs sm:text-sm text-blue-50 leading-relaxed">
                  Fill out our dynamic planner to arrange coordinates in under 90 seconds. We lock appointments in real-time and coordinate with your insurer.
                </p>
              </div>

              <div className="space-y-4 pt-8 relative z-10 border-t border-white/20">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-white/20 flex items-center justify-center text-white">
                    <CheckCircle className="w-4 h-4" />
                  </div>
                  <span className="font-sans text-xs font-bold text-blue-100">
                    Same-day cancellations accepted
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-white/20 flex items-center justify-center text-white">
                    <CheckCircle className="w-4 h-4" />
                  </div>
                  <span className="font-sans text-xs font-bold text-blue-100">
                    Accepted: 30+ major PPO plans
                  </span>
                </div>
              </div>
            </div>

            {/* Column Right: Interactive appointment form */}
            <div className="md:col-span-7 p-8">
              
              {submissionSuccess ? (
                // SUCCESS VIEW
                <div className="h-full flex flex-col justify-center items-center text-center py-10 space-y-6">
                  <div className="w-16 h-16 rounded-full bg-emerald-500 text-white flex items-center justify-center animate-bounce shadow-lg">
                    <CheckCircle className="w-10 h-10" />
                  </div>
                  <div className="space-y-2">
                    <span className="text-xs font-mono text-emerald-600 font-bold uppercase tracking-widest block">
                      Booking Confirmed
                    </span>
                    <h4 className="font-sans font-extrabold text-xl text-slate-900 dark:text-white">
                      Your Smile is Locked In!
                    </h4>
                    <p className="font-sans text-xs text-slate-500 dark:text-slate-400 leading-normal max-w-sm">
                      We've reserved your session. A patient advocate is dispatching confirmation details to you shortly.
                    </p>
                  </div>

                  {/* Reference card */}
                  <div className="w-full max-w-sm rounded-2xl p-4 bg-slate-50 dark:bg-slate-950 border border-slate-100 dark:border-slate-800 text-left space-y-3">
                    <div className="flex justify-between border-b border-dashed border-slate-200/50 pb-2">
                      <span className="text-xs text-slate-400">Reference ID:</span>
                      <span className="text-xs font-mono font-bold text-slate-800 dark:text-white uppercase">{submissionSuccess.id}</span>
                    </div>
                    <div className="flex justify-between text-xs">
                      <span className="text-slate-400">Patient name:</span>
                      <span className="font-bold text-slate-800 dark:text-white">{submissionSuccess.name}</span>
                    </div>
                    <div className="flex justify-between text-xs">
                      <span className="text-slate-400">Treatment:</span>
                      <span className="font-bold text-blue-600 dark:text-cyan-400">
                        {SERVICES.find((s) => s.id === submissionSuccess.service)?.title || submissionSuccess.service}
                      </span>
                    </div>
                    <div className="flex justify-between text-xs">
                      <span className="text-slate-400">Date / Time:</span>
                      <span className="font-bold text-slate-800 dark:text-white">{submissionSuccess.date} @ {submissionSuccess.time}</span>
                    </div>
                  </div>

                  <button
                    onClick={() => setSubmissionSuccess(null)}
                    className="px-6 py-2.5 rounded-xl font-sans font-bold text-xs bg-slate-100 hover:bg-slate-200 text-slate-700 dark:bg-slate-800 dark:hover:bg-slate-700 dark:text-slate-300 transition-colors cursor-pointer"
                  >
                    Schedule Another Spot
                  </button>
                </div>
              ) : (
                // FORM VIEW
                <form onSubmit={handleFormSubmit} className="space-y-5 text-left" noValidate>
                  <div className="space-y-1">
                    <h4 className="font-sans font-extrabold text-lg text-slate-900 dark:text-white">
                      Book Your Consultation
                    </h4>
                    <p className="font-sans text-[11px] sm:text-xs text-slate-400">
                      Input your contact options below. Secure, fast diagnostic mapping.
                    </p>
                  </div>

                  {/* Submit validation Alert */}
                  {errors.submit && (
                    <div className="p-3 rounded-lg bg-red-50 dark:bg-red-950/30 text-red-600 dark:text-red-400 text-xs flex gap-2 items-start">
                      <AlertCircle className="w-4 h-4 flex-shrink-0" />
                      <span>{errors.submit}</span>
                    </div>
                  )}

                  {/* Row Name & Email email */}
                  <div className="grid sm:grid-cols-2 gap-4">
                    {/* Name */}
                    <div className="space-y-1">
                      <label className="block text-[10px] font-bold text-slate-550 uppercase tracking-widest leading-none">
                        Full Name
                      </label>
                      <div className="relative">
                        <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                        <input
                          type="text"
                          name="name"
                          value={formData.name}
                          onChange={handleInputChange}
                          placeholder="Elizabeth Bennett"
                          className={`w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border text-xs text-slate-800 dark:text-white focus:outline-none focus:ring-2 ${
                            errors.name
                              ? "border-red-500 focus:ring-red-150"
                              : "border-slate-150 dark:border-slate-800 focus:border-blue-500 focus:ring-blue-100"
                          }`}
                        />
                      </div>
                      {errors.name && <p className="text-[10px] font-medium text-red-500 mt-0.5">{errors.name}</p>}
                    </div>

                    {/* Email */}
                    <div className="space-y-1">
                      <label className="block text-[10px] font-bold text-slate-550 uppercase tracking-widest leading-none">
                        Email Address
                      </label>
                      <div className="relative">
                        <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                        <input
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleInputChange}
                          placeholder="elizabeth@domain.com"
                          className={`w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border text-xs text-slate-800 dark:text-white focus:outline-none focus:ring-2 ${
                            errors.email
                              ? "border-red-500 focus:ring-red-150"
                              : "border-slate-150 dark:border-slate-800 focus:border-blue-500 focus:ring-blue-100"
                          }`}
                        />
                      </div>
                      {errors.email && <p className="text-[10px] font-medium text-red-500 mt-0.5">{errors.email}</p>}
                    </div>
                  </div>

                  {/* Row Phone & Service */}
                  <div className="grid sm:grid-cols-2 gap-4">
                    {/* Phone phone */}
                    <div className="space-y-1">
                      <label className="block text-[10px] font-bold text-slate-550 uppercase tracking-widest leading-none">
                        Phone Number
                      </label>
                      <div className="relative">
                        <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                        <input
                          type="tel"
                          name="phone"
                          value={formData.phone}
                          onChange={handleInputChange}
                          placeholder="(555) 765-4321"
                          className={`w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border text-xs text-slate-800 dark:text-white focus:outline-none focus:ring-2 ${
                            errors.phone
                              ? "border-red-500 focus:ring-red-150"
                              : "border-slate-150 dark:border-slate-800 focus:border-blue-500 focus:ring-blue-100"
                          }`}
                        />
                      </div>
                      {errors.phone && <p className="text-[10px] font-medium text-red-500 mt-0.5">{errors.phone}</p>}
                    </div>

                    {/* Service select dropdown */}
                    <div className="space-y-1">
                      <label className="block text-[10px] font-bold text-slate-550 uppercase tracking-widest leading-none">
                        Service Needed
                      </label>
                      <select
                        name="service"
                        value={formData.service}
                        onChange={handleInputChange}
                        className={`w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border text-xs text-slate-800 dark:text-white focus:outline-none focus:ring-2 ${
                          errors.service
                            ? "border-red-500 focus:ring-red-150"
                            : "border-slate-150 dark:border-slate-800 focus:border-blue-500 focus:ring-blue-100"
                        }`}
                      >
                        <option value="">-- Choose Dental Service --</option>
                        {SERVICES.map((s) => (
                          <option key={s.id} value={s.id}>
                            {s.title} ({s.tag || "Treatment"})
                          </option>
                        ))}
                      </select>
                      {errors.service && <p className="text-[10px] font-medium text-red-500 mt-0.5">{errors.service}</p>}
                    </div>
                  </div>

                  {/* Row Date & Time prefers */}
                  <div className="grid sm:grid-cols-2 gap-4">
                    {/* Date */}
                    <div className="space-y-1">
                      <label className="block text-[10px] font-bold text-slate-550 uppercase tracking-widest leading-none">
                        Preferred Date
                      </label>
                      <div className="relative">
                        <CalendarDays className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                        <input
                          type="date"
                          name="date"
                          min={getMinDateString()}
                          value={formData.date}
                          onChange={handleInputChange}
                          className={`w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border text-xs text-slate-800 dark:text-white focus:outline-none focus:ring-2 ${
                            errors.date
                              ? "border-red-500 focus:ring-red-150"
                              : "border-slate-150 dark:border-slate-800 focus:border-blue-500 focus:ring-blue-105"
                          }`}
                        />
                      </div>
                      {errors.date && <p className="text-[10px] font-medium text-red-500 mt-0.5">{errors.date}</p>}
                    </div>

                    {/* Time select dropdown */}
                    <div className="space-y-1">
                      <label className="block text-[10px] font-bold text-slate-550 uppercase tracking-widest leading-none">
                        Preferred Time
                      </label>
                      <div className="relative">
                        <Clock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
                        <select
                          name="time"
                          value={formData.time}
                          onChange={handleInputChange}
                          className={`w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border text-xs text-slate-800 dark:text-white focus:outline-none focus:ring-2 ${
                            errors.time
                              ? "border-red-500 focus:ring-red-101"
                              : "border-slate-150 dark:border-slate-800 focus:border-blue-500 focus:ring-blue-100"
                          }`}
                        >
                          <option value="">-- Choose Slot --</option>
                          {availableHours.map((h, i) => (
                            <option key={i} value={h}>{h}</option>
                          ))}
                        </select>
                      </div>
                      {errors.time && <p className="text-[10px] font-medium text-red-500 mt-0.5">{errors.time}</p>}
                    </div>
                  </div>

                  {/* Message message */}
                  <div className="space-y-1">
                    <label className="block text-[10px] font-bold text-slate-550 uppercase tracking-widest leading-none">
                      Additional Message (Optional)
                    </label>
                    <div className="relative">
                      <MessageSquare className="absolute left-3.5 top-3.5 w-4 h-4 text-slate-400" />
                      <textarea
                        name="message"
                        value={formData.message}
                        onChange={handleInputChange}
                        rows={3}
                        placeholder="Detail any symptoms, anxiety elements, or specific dentists preference..."
                        className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-150 dark:border-slate-800 text-xs text-slate-800 dark:text-white focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                      />
                    </div>
                  </div>

                  {/* Critical Emergency option */}
                  <div className="flex items-center gap-2 py-1 bg-red-50/40 dark:bg-red-950/20 rounded-xl px-4 border border-red-100/30">
                    <input
                      type="checkbox"
                      id="emergency"
                      name="emergency"
                      checked={formData.emergency}
                      onChange={handleInputChange}
                      className="w-4 h-4 text-red-650 bg-slate-100 rounded focus:ring-red-500 focus:ring-2"
                    />
                    <label htmlFor="emergency" className="font-sans text-xs font-bold text-red-700 dark:text-red-400 cursor-pointer select-none">
                      ⚠️ Mark as Urgent Emergency (Severe Pain / Injury / Abscess)
                    </label>
                  </div>

                  {/* Book Appointment CTA Button button */}
                  <button
                    id="submit-form-cta"
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-4 rounded-2xl font-sans font-bold text-sm text-white bg-gradient-to-r from-blue-630 to-cyan-502 hover:from-blue-730 hover:to-cyan-602 border-none shadow-lg shadow-blue-500/20 flex items-center justify-center gap-2 duration-300 disabled:opacity-50 hover:translate-y-[-1px] cursor-pointer"
                  >
                    {isSubmitting ? (
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    ) : (
                      <>
                        <Sparkles className="w-4.5 h-4.5" />
                        <span>Book Clinic Appointment</span>
                      </>
                    )}
                  </button>
                </form>
              )}

            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
