import express from "express";
import path from "path";
import dotenv from "dotenv";
import { GoogleGenAI } from "@google/genai";
import { createServer as createViteServer } from "vite";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini Client safely
const aiApiKey = process.env.GEMINI_API_KEY;
let ai: GoogleGenAI | null = null;

if (aiApiKey) {
  ai = new GoogleGenAI({
    apiKey: aiApiKey,
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
} else {
  console.warn("WARNING: GEMINI_API_KEY is not defined in the environment. Chatbot will run in simulation mode.");
}

// In-memory submissions log (for demo/admin insights)
const appointmentSubmissions: any[] = [];

// API Endpoint: Appointment Booking
app.post("/api/appointments", (req, res) => {
  try {
    const { name, email, phone, service, date, time, message, emergency } = req.body;
    
    if (!name || !email || !phone || !service || !date || !time) {
      return res.status(400).json({ error: "Required fields are missing." });
    }

    const appointment = {
      id: "APT-" + Date.now().toString().slice(-6),
      name,
      email,
      phone,
      service,
      date,
      time,
      message: message || "",
      emergency: !!emergency,
      createdAt: new Date().toISOString(),
      status: emergency ? "Urgent Confirmation Needed" : "Confirmed"
    };

    appointmentSubmissions.push(appointment);
    console.log("New Appointment Booked Successfully:", appointment);

    return res.status(201).json({
      success: true,
      message: "Appointment saved successfully!",
      appointment
    });
  } catch (err: any) {
    return res.status(500).json({ error: err.message || "Internal Server Error" });
  }
});

// API Endpoint: Get registered appointments
app.get("/api/appointments", (req, res) => {
  res.json({ appointments: appointmentSubmissions });
});

// SYSTEM INSTRUCTION FOR DENTAL CHATBOT
const DENTAL_SYSTEM_INSTRUCTION = `
You are a friendly, professional, and knowledgeable digital dental assistant named "Dr. Bright's AI Assistant" representing "Bright Smile Dental".
You help users with dental health questions, cosmetic surgery requests, teeth whitening, implant consultations, orthodontics, oral hygiene tips, and appointment booking inquiries.

Bright Smile Dental Information:
- Address: 120 Sparkle Avenue, Suite 400, Dental Plaza, NY 10001
- Phone Number: (555) 123-4567
- Email: care@brightsmiledental.com
- Opening Hours: Monday to Friday: 8:00 AM – 7:00 PM, Saturday: 9:00 AM – 4:00 PM, Sunday: Closed.
- Emergency services: Available 24/7. Call (555) 123-4567 Ext 9 for instant support.
- Pricing policy: Highly competitive, accept all major dental insurances, offer low-interest financing plans.

Available Treatments & Specialties:
1. General Dentistry: Regular cleanings, fillings, checkups, x-rays, pediatric dental care.
2. teeth Whitening: Advanced laser whitening, take-home customized kits for beautiful pearly whites.
3. Dental Implants: Permanent tooth restorations using titanium roots and hand-crafted Zirconia crowns.
4. Orthodontics: Invisalign (clear aligners) and state-of-the-art ceramic braces.
5. Cosmetic Dentistry: Porcelain veneers, dental bonding, gums contouring.
6. Root Canal Treatment: Comfortable, pain-free endodontics to save infected teeth.
7. Emergency Dental Care: Instant appointments for chipped teeth, severe pain, abscesses, or trauma.

Rules:
1. Speak with warmth, elegance, empathy, and clarity.
2. Give actionable, expert dental tips (e.g., proper brushing techniques, flossing practices, avoiding high-sugar items).
3. If they inquire about booking an appointment, provide friendly assistance and tell them they can fill out the interactive booking form on the webpage directly, or you can guide them on what services fit their needs.
4. IMPORTANT: Always state that your responses are informational and do not substitute a physical/in-person professional diagnosis. For severe pain, swelling, or active bleeding, urge them to utilize our "24/7 Emergency Line" or visit an emergency room.
5. Keep answers clear, structured, and easy to read using Markdown (bolding highlights, bullet points).
6. Do NOT invent other team members, prices or policies unless specified here.
7. Say something welcoming in your first line!
`;

// API Endpoint: Chatbot communication
app.post("/api/chat", async (req, res) => {
  try {
    const { messages } = req.body;
    
    if (!messages || !Array.isArray(messages)) {
      return res.status(400).json({ error: "Invalid prompt structure. Expected an array of message objects." });
    }

    // Convert messages to Gemini SDK structure
    // We can extract the latest message or pass history
    const conversation = messages.map((m: any) => ({
      role: m.role === "user" ? "user" : "model",
      parts: [{ text: m.content }]
    }));

    // If API key is missing, fall back to simulated response for nice development experience
    if (!ai) {
      const lastUserMsg = conversation[conversation.length - 1]?.parts[0]?.text || "";
      const simulatedResponse = simulateDentalResponse(lastUserMsg);
      return res.json({ response: simulatedResponse });
    }

    // Initialize chat session with history and system instruction
    const lastMsg = conversation[conversation.length - 1];
    
    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: conversation,
      config: {
        systemInstruction: DENTAL_SYSTEM_INSTRUCTION,
        temperature: 0.7,
      }
    });

    const reply = response.text || "I apologize, but I am experiencing issues generating a response right now. Please feel free to call our reception desk directly.";
    res.json({ response: reply });
  } catch (err: any) {
    console.error("Gemini API Error:", err);
    res.status(500).json({ error: "Failed to communicate with AI Assistant.", details: err.message });
  }
});

// A helpful local fallback router in case the API key is not yet set
function simulateDentalResponse(userMsg: string): string {
  const norm = userMsg.toLowerCase();
  if (norm.includes("whitening") || norm.includes("white")) {
    return "💡 **Teeth Whitening Guide**\n\nAt *Bright Smile Dental*, we offer premium, state-of-the-art laser teeth whitening that can brighten your smile by several shades in just one visit! It is 100% safe, completed by certified practitioners, and paired with custom take-home maintenance kit.\n\nWould you like to explore scheduling a cosmetic consultation?";
  }
  if (norm.includes("implant") || norm.includes("missing")) {
    return "🦷 **Dental Implants & Restoration**\n\nOur clinic specializes in high-durability dental implants. Utilizing leading 3D diagnostics, our certified periodontists place premium titanium roots that fuse structure with jawbones, capped off with artisan porcelain crowns.\n\nWe offer interest-free payment terms for implants. You can book an implant diagnostic session using the form on this page.";
  }
  if (norm.includes("brace") || norm.includes("invisalign") || norm.includes("orthodontic")) {
    return "✨ **Orthodontic & Invisalign Services**\n\nWe provide both advanced invisible clear aligners (**Invisalign**) and lightweight cosmetic ceramic braces.\n- Invisalign is virtually invisible, removable, and lets you eat comfortably.\n- Expected results range from 6 to 18 months depending on cases.\n\nOur specialists can assess alignment with a digital 3D oral scan here at the office!";
  }
  if (norm.includes("emergency") || norm.includes("pain") || norm.includes("toothache") || norm.includes("bleeding")) {
    return "⚠️ **IMPORTANT NOTICE: Dental Emergency**\n\nActive severe pain, swelling, facial trauma, or persistent bleeding requires **immediate clinical attention**.\n\n- **Call our 24/7 Emergency Response Line immediately at (555) 123-4567 Ext 9.**\n- We schedule same-day emergency triage visits to save teeth and relieve discomfort.\n- Place a cold compress on the cheek and avoid extremely hot/cold beverages until evaluated.";
  }
  if (norm.includes("appointment") || norm.includes("book") || norm.includes("schedule")) {
    return "📅 **Booking your visit is straightforward!**\n\nYou can schedule an appointment instantly in 2 ways:\n1. Use our visual **Appointment Booking Panel** on this webpage. Enter your details, choose a convenient date/time, and we will lock your spot in real-time.\n2. Call our patient concierge desk at **(555) 123-4567**.\n\nIs there a specific dental concern you'd like to address during your visit?";
  }
  
  return "👋 **Welcome to Bright Smile Dental!**\n\nI am your digital dental assistant. I am here to help you with:\n- 🪥 **Oral Hygiene advice** (how to brush & brush materials)\n- 🦷 **Dental treatments** (veneers, implants, aligners, root canals)\n- 📅 **Scheduling and support hours**\n- 💸 **Insurance & Payment options**\n\nWhat can I clarify for you today to keep your smile shining?";
}

// Vite and Static assets mounting
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`[Bright Smile Dental Backend] Running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
