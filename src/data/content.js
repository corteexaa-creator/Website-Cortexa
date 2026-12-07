// =====================================================================
//  ALL SITE CONTENT LIVES HERE. Search for "REPLACE" or "[" to find
//  every placeholder you need to fill in.
// =====================================================================

export const site = {
  // REPLACE: company details
  name: "Cortexa",
  tagline: "AI chatbots and automation that run your business 24/7",
  email: "corteexaa@gmail.com", // REPLACE
  whatsapp: "+91XXXXXXXXXX", // REPLACE (digits only after +, used in wa.me link)
  bookingUrl: "https://calendly.com/corteexaa/30min", // REPLACE: Calendly / Cal.com link
  linkedin: "https://linkedin.com/company/REPLACE", // REPLACE
  github: "https://github.com/REPLACE", // REPLACE
  url: "https://REPLACE-YOUR-DOMAIN.com",
  // Form endpoint is read from .env (VITE_FORM_ENDPOINT). Placeholder fallback below.
  formEndpoint: import.meta.env.VITE_FORM_ENDPOINT || "https://formspree.io/f/REPLACE_ME",
  web3formsKey: import.meta.env.VITE_WEB3FORMS_KEY || "",
  // Reviews are stored in Supabase (see supabase/reviews.sql and .env.example)
  supabaseUrl: (import.meta.env.VITE_SUPABASE_URL || "").replace(/\/$/, ""),
  supabaseKey: import.meta.env.VITE_SUPABASE_ANON_KEY || "",
};

export const reviews = {
  eyebrow: "Reviews",
  title: "What people say about us",
  subtitle: "Worked with us? Share your experience. Everyone can read it.",
};

export const nav = [
  { label: "Services", href: "#services" },
  { label: "Work", href: "#work" },
  { label: "Process", href: "#process" },
  { label: "About", href: "#about" },
  { label: "Reviews", href: "#reviews" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact" },
];

export const hero = {
  badge: "AI & automation services for your business",
  // REPLACE: tune the headline to your niche
  title: "Your business, running smarter with AI built around you.",
  subtitle:
    "Cortexa is a service team that designs, builds and looks after AI chatbots, automations and custom apps, so you get working results without hiring a tech team.",
  primaryCta: "Book a Free Call",
  secondaryCta: "See Our Services",
  trustLine: "Chatbots · Automation · Custom Apps · Consulting",
};

export const services = {
  eyebrow: "Services",
  title: "What we can take off your plate",
  subtitle: "Pick one thing to start with. Most clients begin small and add more once they see it working.",
  cta: "Not sure which one you need? Tell us about your business",
  items: [
    {
      icon: "chat",
      title: "Custom RAG Chatbots",
      description:
        "A chatbot trained on your own documents, prices and policies. It answers customers accurately, in your tone, any time of day.",
      outcome: "Fewer repeat questions for your team, faster replies for your customers.",
    },
    {
      icon: "agent",
      title: "AI Agents & Workflow Automation",
      description:
        "Assistants that take action, not just talk: qualify leads, send follow-ups, update records and hand off to you when needed.",
      outcome: "Routine work gets done without you chasing it.",
    },
    {
      icon: "app",
      title: "AI-Powered Web Apps / MVPs",
      description:
        "A working version of your product idea, built fast with AI at its core. Real users can try it, not just a slide deck.",
      outcome: "Test your idea with real customers before spending big.",
    },
    {
      icon: "flow",
      title: "Business Process Automation",
      description:
        "Connect WhatsApp, Gmail, Google Sheets and your CRM so information moves by itself instead of being copied by hand.",
      outcome: "Less manual data entry and fewer missed messages.",
    },
    {
      icon: "compass",
      title: "AI Consulting & System Design",
      description:
        "Not sure where AI fits in your business? We review how you work and give you a clear, honest plan with priorities.",
      outcome: "A practical roadmap, so you spend only where it pays off.",
    },
  ],
};

export const work = {
  eyebrow: "Work",
  title: "Demo projects that show how it works",
  subtitle:
    "These are demonstration builds, not client projects. They show the kind of solution we can build for your business.",
  cta: "Want something like this for your business? Let's talk",
  items: [
    {
      label: "Demo Project",
      title: "Appointment Assistant for a Clinic", // REPLACE
      problem: "Reception staff spend hours answering the same timing, fee and booking questions.",
      solution: "A chatbot that answers common questions from the clinic's own info and books slots.",
      tech: ["React", "FastAPI", "LangChain", "PostgreSQL"],
      result: "[Add result]",
      demoUrl: "#", // REPLACE
      videoUrl: "#", // REPLACE
    },
    {
      label: "Demo Project",
      title: "Student Enquiry Bot for a Coaching Institute", // REPLACE
      problem: "Parents ask about batches, fees and schedules at all hours, and leads go cold overnight.",
      solution: "A WhatsApp-ready assistant that replies instantly and collects contact details for follow-up.",
      tech: ["LangGraph", "FastAPI", "Vector DB", "WhatsApp API"],
      result: "[Add result]",
      demoUrl: "#", // REPLACE
      videoUrl: "#", // REPLACE
    },
    {
      label: "Demo Project",
      title: "Order & Support Assistant for an Online Store", // REPLACE
      problem: "Order status and return questions flood the inbox and slow down real sales conversations.",
      solution: "An assistant that looks up orders, explains return rules and logs issues to a sheet.",
      tech: ["React", "LangChain", "Google Sheets", "Docker"],
      result: "[Add result]",
      demoUrl: "#", // REPLACE
      videoUrl: "#", // REPLACE
    },
  ],
};

export const process = {
  eyebrow: "Process",
  title: "How working together goes",
  subtitle: "Four clear steps. You always know what happens next.",
  cta: "Ready for step one? It's a free call",
  steps: [
    {
      title: "Discovery",
      description: "We talk about your business, what slows you down and what you want to fix first. No jargon, no obligation.",
    },
    {
      title: "Proposal",
      description: "You get a written plan with what we'll build, how long it takes and what it costs, before anything starts.",
    },
    {
      title: "Build",
      description: "We build in short steps and show you progress along the way, so there are no surprises at the end.",
    },
    {
      title: "Launch & Support",
      description: "We go live together, train your team and stay available to fix and improve things after launch.",
    },
  ],
};

export const about = {
  eyebrow: "About",
  title: "The people building your system",
  subtitle: "You work directly with the founders, not a layer of account managers.",
  cta: "Want to meet us? Book a quick intro call",
  // REPLACE: names, roles, bios, skills, links, and photos (put images in /public and set `photo`)
  founders: [
    {
      name: "Priyanshu Pandey",
      role: "Co-founder & AI Engineer",
      photo: "", // e.g. "/founder1.jpg"
      bio: "[Write 2 short sentences: what you build and why you care about helping small businesses.]",
      skills: ["[Skill]", "[Skill]", "[Skill]"],
      linkedin: "https://linkedin.com/in/REPLACE",
      github: "https://github.com/REPLACE",
    },
    {
      name: "Sanyam Goel",
      role: "Co-founder & Full-Stack Developer",
      photo: "",
      bio: "[Write 2 short sentences: what you build and why you care about helping small businesses.]",
      skills: ["[Skill]", "[Skill]", "[Skill]"],
      linkedin: "https://linkedin.com/in/REPLACE",
      github: "https://github.com/REPLACE",
    },
  ],
};

export const faq = {
  eyebrow: "FAQ",
  title: "Questions owners usually ask",
  subtitle: "",
  cta: "Still have a question? Send it over",
  // REPLACE: adjust answers to match your real terms
  items: [
    {
      q: "How long does a project take?",
      a: "[Edit to match your reality.] A simple chatbot can often be live in a couple of weeks. Larger automations or apps take longer. You'll get a clear timeline in your proposal before we start.",
    },
    {
      q: "How much does it cost?",
      a: "[Add your pricing approach.] Cost depends on what you need. After a free call you'll get a fixed written quote, so you know the price before committing.",
    },
    {
      q: "Do I own the code and the system?",
      a: "[Confirm your policy.] Yes. When the project is paid for, the code and the accounts we set up for you belong to you.",
    },
    {
      q: "What happens after launch?",
      a: "[Edit your support terms.] We stay available for fixes and improvements. You can choose a monthly support plan or ask for help only when you need it.",
    },
    {
      q: "Is my business data safe?",
      a: "[Confirm your practices.] We only use the data needed for your project, keep access limited, and can sign an NDA. We'll explain exactly where your data is stored and who can see it.",
    },
    {
      q: "How do I get started?",
      a: "Book a free call or send a message through the form below. Tell us what takes up most of your time, and we'll suggest where to begin.",
    },
  ],
};

export const contact = {
  eyebrow: "Contact",
  title: "Tell us what you'd like to fix",
  subtitle: "Share a few details and we'll reply with honest next steps. No pressure, no sales scripts.",
  cta: "Prefer to talk? Book a free call",
  needs: [
    "Chatbot for my business",
    "AI agent / workflow automation",
    "Web app or MVP",
    "WhatsApp / Gmail / Sheets / CRM automation",
    "Consulting / not sure yet",
  ],
  // REPLACE: budget ranges in your currency
  budgets: ["Under ₹25,000", "₹25,000 – ₹75,000", "₹75,000 – ₹2,00,000", "₹2,00,000+", "Not sure yet"],
};

export const footer = {
  links: [
    { label: "Privacy Policy", href: "#" }, // REPLACE with real page
    { label: "Terms", href: "#" }, // REPLACE with real page
  ],
};
