// =====================================================================
//  ALL SITE CONTENT LIVES HERE. Search for "REPLACE" or "[" to find
//  every placeholder you need to fill in.
// =====================================================================

export const site = {
  // REPLACE: company details
  name: "Cortivo",
  tagline: "AI chatbots and automation that run your business 24/7",
  email: "corteexaa@gmail.com", // REPLACE
  whatsapp: "+91XXXXXXXXXX", // REPLACE (digits only after +, used in wa.me link)
  bookingUrl: "https://calendly.com/corteexaa/30min", // REPLACE: Calendly / Cal.com link
  linkedin: "https://linkedin.com/company/REPLACE", // REPLACE
  github: "https://github.com/REPLACE", // REPLACE
  url: "https://website-cortexa.vercel.app",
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
    "Cortivo is a service team that designs, builds and looks after AI chatbots, automations and custom apps, so you get working results without hiring a tech team.",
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
      icon: "web",
      title: "Web Development",
      description:
        "Fast, good-looking websites and web apps built around your business: company sites, booking and ordering pages, dashboards and customer portals.",
      outcome: "A site that looks professional and turns visitors into enquiries.",
    },
    {
      icon: "mobile",
      title: "Mobile App Development",
      description:
        "Android and iOS apps for your customers or your team, built once and working smoothly on every phone.",
      outcome: "Your business in your customers’ pockets, not just on a website.",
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
  title: "Step through a door, take the tour",
  subtitle:
    "Each door opens a full walkthrough of a demonstration build: the problem, the solution, how it works and what it's made of. These are demos, not client projects.",
  cta: "Want something like this for your business? Let's talk",
  items: [
    {
      slug: "clinic-appointment-assistant",
      label: "Demo Project",
      industry: "Healthcare",
      color: "#2dd4bf",
      title: "Appointment Assistant for a Clinic", // REPLACE
      short: "Answers timing and fee questions, then books the slot.",
      overview:
        "A chatbot that lives on a clinic's website and WhatsApp, answers patient questions from the clinic's own information and books appointments without a receptionist picking up the phone.", // REPLACE
      problem: "Reception staff spend hours answering the same timing, fee and booking questions.",
      painPoints: [
        "The same ten questions arrive all day, by phone and message.",
        "Calls after clinic hours go unanswered, so patients book elsewhere.",
        "Double bookings happen when slots are tracked on paper.",
      ],
      solution: "A chatbot that answers common questions from the clinic's own info and books slots.",
      features: [
        { title: "Answers from your info", text: "Doctors, timings, fees and policies are loaded from the clinic's own documents, so replies stay accurate." },
        { title: "Books real slots", text: "Checks the calendar, offers open times and confirms the booking in the same chat." },
        { title: "Reminders", text: "Sends a confirmation and a reminder so fewer patients miss their visit." },
        { title: "Hands off to a human", text: "Anything medical or unclear is passed to the front desk with the chat history attached." },
      ],
      flow: [
        { title: "Patient asks", text: "A question arrives on the website chat or WhatsApp." },
        { title: "Assistant finds the answer", text: "It searches the clinic's documents and replies in plain language." },
        { title: "Slot is offered and booked", text: "It checks availability and writes the appointment to the database." },
        { title: "Clinic is notified", text: "Staff see the booking in a simple dashboard and the patient gets a confirmation." },
      ],
      tech: ["React", "FastAPI", "LangChain", "PostgreSQL"],
      result: "[Add result]",
      results: [
        { value: "[Add]", label: "Questions answered without staff" },
        { value: "[Add]", label: "Bookings made after hours" },
        { value: "[Add]", label: "Hours saved per week" },
      ],
      demoUrl: "#", // REPLACE
      videoUrl: "#", // REPLACE
    },
    {
      slug: "coaching-enquiry-bot",
      label: "Demo Project",
      industry: "Education",
      color: "#fbbf24",
      title: "Student Enquiry Bot for a Coaching Institute", // REPLACE
      short: "Replies to parents instantly and captures every lead.",
      overview:
        "A WhatsApp-ready assistant for a coaching institute that answers questions about batches, fees and schedules at any hour and collects contact details so the team can follow up.", // REPLACE
      problem: "Parents ask about batches, fees and schedules at all hours, and leads go cold overnight.",
      painPoints: [
        "Enquiries arrive at night and are answered the next afternoon.",
        "Fee and batch details get quoted differently by different staff.",
        "Lead details are scattered across phones and notebooks.",
      ],
      solution: "A WhatsApp-ready assistant that replies instantly and collects contact details for follow-up.",
      features: [
        { title: "Instant replies, 24/7", text: "Batch timings, fee structure and syllabus answered in seconds, in the parent's language." },
        { title: "Lead capture", text: "Asks for name, class and phone number naturally during the chat and saves them." },
        { title: "Consistent answers", text: "One source of truth for fees and schedules, so every parent hears the same thing." },
        { title: "Follow-up ready", text: "Counsellors get a ranked list of warm leads each morning." },
      ],
      flow: [
        { title: "Parent messages", text: "A message arrives on WhatsApp at any hour." },
        { title: "Agent understands intent", text: "It decides whether this is a fee, batch, demo-class or admission question." },
        { title: "Answer and capture", text: "It replies from the institute's data and collects contact details." },
        { title: "Team follows up", text: "The lead lands in a sheet with a summary of what the parent asked." },
      ],
      tech: ["LangGraph", "FastAPI", "Vector DB", "WhatsApp API"],
      result: "[Add result]",
      results: [
        { value: "[Add]", label: "Average first-reply time" },
        { value: "[Add]", label: "Leads captured per month" },
        { value: "[Add]", label: "Enquiries handled overnight" },
      ],
      demoUrl: "#", // REPLACE
      videoUrl: "#", // REPLACE
    },
    {
      slug: "store-order-support-assistant",
      label: "Demo Project",
      industry: "E-commerce",
      color: "#fb7185",
      title: "Order & Support Assistant for an Online Store", // REPLACE
      short: "Order status, returns and issues, handled in chat.",
      overview:
        "A support assistant for an online store that looks up orders, explains return rules and logs any real problem to a sheet, so the team only deals with what needs a human.", // REPLACE
      problem: "Order status and return questions flood the inbox and slow down real sales conversations.",
      painPoints: [
        "\"Where is my order?\" makes up most of the inbox.",
        "Return rules are explained inconsistently.",
        "Real complaints get buried under routine questions.",
      ],
      solution: "An assistant that looks up orders, explains return rules and logs issues to a sheet.",
      features: [
        { title: "Order lookup", text: "Customer enters an order number and gets live status and tracking." },
        { title: "Return rules explained", text: "Clear answers on eligibility, timelines and steps, based on the store's policy." },
        { title: "Issue logging", text: "Damaged item or wrong size? The case is logged to Google Sheets with all the details." },
        { title: "Easy to deploy", text: "Packaged in Docker so it runs the same on any server." },
      ],
      flow: [
        { title: "Customer asks", text: "A question comes in through the website chat widget." },
        { title: "Assistant checks the order", text: "It fetches the order record and matches the question to a policy." },
        { title: "Reply or escalate", text: "Routine questions are answered; problems are logged with context." },
        { title: "Team resolves", text: "Staff open the sheet and work through only the logged issues." },
      ],
      tech: ["React", "LangChain", "Google Sheets", "Docker"],
      result: "[Add result]",
      results: [
        { value: "[Add]", label: "Support tickets deflected" },
        { value: "[Add]", label: "Average response time" },
        { value: "[Add]", label: "Issues logged automatically" },
      ],
      demoUrl: "#", // REPLACE
      videoUrl: "#", // REPLACE
    },
    {
      // REPLACE: sample 4th door. Edit or delete this whole block; the layout adapts to 3 or 4.
      slug: "real-estate-lead-automation",
      label: "Demo Project",
      industry: "Real Estate",
      color: "#38bdf8",
      title: "Lead Follow-up Automation for a Property Agency", // REPLACE
      short: "Qualifies enquiries and schedules site visits automatically.",
      overview:
        "An automation that picks up every property enquiry from forms, email and WhatsApp, qualifies the buyer with a few questions and books a site visit with the right agent.", // REPLACE
      problem: "Enquiries come from five places, and agents forget to follow up while chasing the loudest lead.",
      painPoints: [
        "Leads are spread across forms, email, calls and messages.",
        "Slow follow-up means buyers contact competing agencies.",
        "Agents cannot tell serious buyers from casual browsers.",
      ],
      solution: "A workflow that collects every enquiry in one place, scores it and triggers the right follow-up.",
      features: [
        { title: "One inbox for leads", text: "Forms, email and WhatsApp enquiries all flow into one sheet and CRM." },
        { title: "Smart qualification", text: "Asks budget, location and timeline, then scores how ready the buyer is." },
        { title: "Auto follow-ups", text: "Sends the right message at the right time until the lead replies." },
        { title: "Site visit booking", text: "Offers visit slots and adds them to the assigned agent's calendar." },
      ],
      flow: [
        { title: "Enquiry arrives", text: "From any channel, it is captured and de-duplicated." },
        { title: "Buyer is qualified", text: "A short chat collects budget, area and timing." },
        { title: "Lead is scored and routed", text: "Hot leads go straight to an agent with a summary." },
        { title: "Visit is booked", text: "Calendar invite and reminders go out automatically." },
      ],
      tech: ["n8n", "Gmail API", "Google Sheets", "WhatsApp API"],
      result: "[Add result]",
      results: [
        { value: "[Add]", label: "Leads followed up within 5 minutes" },
        { value: "[Add]", label: "Site visits booked" },
        { value: "[Add]", label: "Admin hours saved per week" },
      ],
      demoUrl: "#", // REPLACE
      videoUrl: "#", // REPLACE
    },
  ],
};

export const process = {
  eyebrow: "Process",
  title: "How working together goes",
  subtitle: "Four clear stops on the way from idea to a system you can rely on. You always know where we are and what comes next.",
  startLabel: "Your idea",
  destination: {
    label: "Reliable. Growing.",
    text: "Where every project ends up",
  },
  // one tangible thing you walk away with at each stop (same order as steps)
  milestones: [
    "A clear picture of what to fix first",
    "A written plan, timeline and price",
    "Working progress you can try",
    "Live system, trained team, ongoing support",
  ],
  beliefs: {
    title: "What we believe in",
    items: [
      {
        icon: "shield",
        title: "Reliability",
        text: "We do what we say, when we say it. Systems we build are tested properly, stay up, and keep working long after launch day.",
      },
      {
        icon: "growth",
        title: "Growth",
        text: "Start small, add more once it proves itself. Everything is built so it can grow with your business instead of being rebuilt later.",
      },
    ],
  },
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
  title: "The brains behind our venture",
  subtitle: "Two founders, one promise: you talk to the people who actually build your system.",
  cta: "Want to meet us? Book a quick intro call",
  // REPLACE: edit the text below, add real links, and put photos in /public (set `photo`).
  // Each founder is shown as a resume with three tabs: summary, expertise, approach.
  founders: [
    {
      name: "Priyanshu Pandey",
      role: "Co-founder & AI Engineer",
      photo: "", // e.g. "/founder1.jpg"
      summary: [
        "Hey, I am Priyanshu Pandey.",
        "I build AI that listens, so your customers feel heard at 2 a.m. just like at 2 p.m.",
        "I care about AI that is honest and useful, never flashy. If it saves you one stressful evening, it was worth building.",
      ],
      expertise: [
        { title: "RAG chatbots", text: "Assistants grounded in your own documents, so answers stay accurate and sound like you." },
        { title: "AI agents & workflows", text: "Systems that take action: qualify leads, send follow-ups, update records." },
        { title: "AI you can trust", text: "Testing, guardrails and a graceful hand-off to a human when the AI is unsure." },
      ],
      tools: ["LangChain", "LangGraph", "FastAPI", "Vector DB"],
      approach: [
        "Start with your problem, not the technology.",
        "Explain every step in plain language.",
        "Ship small, measure, then improve.",
      ],
      linkedin: "https://linkedin.com/in/REPLACE",
      github: "https://github.com/REPLACE",
    },
    {
      name: "Sanyam Goel",
      role: "Co-founder & Full-Stack Developer",
      photo: "",
      summary: [
        "Hey, I am Sanyam Goel.",
        "I build the apps and systems behind the scenes, and I treat your product like it is my own, down to the last small detail.",
        "I love turning a messy idea into something that works, and I will stay with you until it does.",
      ],
      expertise: [
        { title: "Web & mobile apps", text: "Fast, clean products your customers enjoy using, on any screen." },
        { title: "Backends & integrations", text: "APIs, databases, WhatsApp, Gmail and Sheets, all talking to each other." },
        { title: "Launch & reliability", text: "Deployment, monitoring and support so it keeps working after day one." },
      ],
      tools: ["React", "FastAPI", "PostgreSQL", "Docker"],
      approach: [
        "Build it properly, once.",
        "Keep you in the loop with working demos.",
        "Stay available after launch.",
      ],
      linkedin: "https://linkedin.com/in/REPLACE",
      github: "https://github.com/REPLACE",
    },
    /* Ayush (hidden)
    {
      name: "Ayush ",
      role: "Data Engineer",
      photo: "",
      summary: [
        "Hey, I am Ayush.",
        "I build the data pipelines and systems that turn raw, messy data into reliable, meaningful insights. I care about clean architecture, scalability, and every detail that makes data work seamlessly.",
        "I love transforming complex data challenges into efficient solutions, and I stay committed until everything runs smoothly.",
      ],
      expertise:[
  {
    title: "Data pipelines & ETL",
    text: "Building reliable pipelines to collect, transform and move data efficiently across systems."
  },
  {
    title: "Data warehouses & databases",
    text: "Designing scalable data architectures, optimizing databases and organizing data for easy access."
  },
  {
    title: "Data processing & automation",
    text: "Automating workflows and transforming raw, messy data into clean, structured, actionable insights."
  },
],
      tools: ["Python", "SQL", "Apache Spark", "Airflow", "PostgreSQL", " dbt", "Docker", "AWS"],
      
approach: [
  "Design scalable data systems built for long-term reliability.",
  "Keep you in the loop with transparent progress and working pipelines.",
  "Monitor, optimize, and maintain data workflows after deployment.",
],

      linkedin: "https://www.linkedin.com/in/ayush-kumar-64ab30304/",
      github: "https://github.com/REPLACE",
    },
    */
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
  headline: "Want to build and connect",
  title: "Want to build and connect?",
  reply: "We usually reply within one business day.",
  formTitle: "Tell us what you'd like to fix",
  formSubtitle: "Share a few details and we'll reply with honest next steps. No pressure, no sales scripts.",
  subtitle: "Pick whichever way suits you. A real person from our team will get back to you.",
  cta: "Prefer to talk? Book a free call",
  needs: [
    "Chatbot for my business",
    "AI agent / workflow automation",
    "Website / web development",
    "Mobile app development",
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
