/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  SITE CONTENT: every word, link and image path on the website lives here.
 *  Edit this file only. Components read from it.
 *
 *  Honesty rule: anything marked `placeholder: true` (testimonials) or any
 *  metric containing "XX" is hidden automatically on the live site. Replace
 *  with real, verified words and numbers (with the client's permission).
 *
 *  Images: leave `image: ""` to show a soft placeholder. To use a real photo,
 *  drop it in /public/images and set e.g. `image: "/images/lynn-luxe.webp"`.
 * ─────────────────────────────────────────────────────────────────────────────
 */

export type Metric = { value: string; label: string };

export type CaseStudy = {
  slug: string;
  client: string;
  industry: string;
  location: string;
  year: string;
  summary: string; // one calm line for the card
  services: string[];
  image: string;
  accent: string; // placeholder tint
  context: string[]; // where things were
  approach: string[]; // how I thought about it
  work: string[]; // what we built
  outcomes: string[]; // what's different now (qualitative, true statements)
  metrics: Metric[]; // optional numbers; any containing "XX" are hidden in production
  gallery: { image: string; caption: string }[];
  testimonial?: { quote: string; name: string; role: string; placeholder?: boolean };
};

export type Testimonial = {
  quote: string;
  name: string;
  business: string;
  image: string;
  placeholder?: boolean;
};

export const site = {
  name: "Geter Mayi",
  firstName: "Geter",
  role: "AI systems, software & growth for modern businesses",
  location: "Itanagar, Arunachal Pradesh, India",
  locationShort: "Itanagar, Arunachal Pradesh",
  email: "mayigeter@gmail.com",
  phone: "+91 93629 57030",
  whatsapp: "919362957030", // digits only, used for the wa.me link
  whatsappMessage: "Hi Geter, I came across your website and would love to talk about my business.",
  instagram: "https://instagram.com/getermayi",
  instagramHandle: "@getermayi",
  linkedin: "TODO", // TODO: full LinkedIn URL (icon appears once set)
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://getermayi.vercel.app", // TODO: switch to your own domain when you add one
  portrait: "", // TODO: "/images/geter.webp" (portrait, ~1200×1500)
  availability: "Taking on a couple of new projects",

  nav: [
    { label: "Work", href: "/work" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
  ],

  hero: {
    eyebrow: "Geter Mayi · Itanagar, Arunachal Pradesh",
    // Words with `em: true` are set in the italic serif.
    headline: [
      { text: "I build the AI that makes your business" },
      { text: "unstoppable.", em: true },
    ],
    sub: "Websites, apps, AI agents and marketing engines, wired into one intelligent system that works around the clock, online and on the ground. Less busywork. More customers. Growth that compounds.",
    primaryCta: "See what I build",
    secondaryCta: "Let's talk",
    chips: ["AI agent replied · 2s", "Lead → booked", "Daily report sent"],
    // Lines "typed" in the hero's terminal strip.
    terminal: ["deploying ai-agent --channel whatsapp", "syncing live dashboard", "automating follow-ups", "shipping mobile app v1.0", "training model on your data"],
  },

  clients: {
    label: "Recently worked with",
    names: ["Lynn Luxe Event Studio", "TP Cakes & Bakes", "Siang Trust Yoga", "Dental clinics in Aalo & Itanagar"],
  },

  hello: {
    eyebrow: "Hello",
    lead: "You didn't start a business to answer the same question fifty times a day.",
    prefix: "Let the system",
    // These rotate in the headline.
    words: ["reply instantly.", "follow up.", "fill your calendar.", "run the numbers."],
    line: "I design the brand, build the technology and train the AI, so your business attracts customers, serves them and grows, even while you sleep.",
    engineTitle: "The growth engine",
    journey: [
      { title: "Attract", body: "Content, ads and a brand people stop for.", stat: "Always on" },
      { title: "Convert", body: "Sites and apps that turn visitors into bookings.", stat: "One tap" },
      { title: "Automate", body: "AI agents reply, follow up and handle the busywork.", stat: "24 / 7" },
      { title: "Scale", body: "Live dashboards show what works. We double down.", stat: "Compounding" },
    ],
  },

  services: {
    eyebrow: "What I build",
    // Heading lines (wrap a word in *asterisks* for the italic serif).
    titleLines: ["One intelligent system.", "*Every* part of your business."],
    items: [
      {
        label: "AI agents & automation",
        title: "Hire a team that *never* sleeps.",
        body: "Custom agentic AI that answers customers, qualifies leads, books appointments and runs your workflows around the clock.",
        outcome: "Hours back every week. Not a single lead left waiting.",
        tags: ["Agentic AI", "AI agents", "Workflow automation", "n8n"],
        tint: "#16A34A",
        textTint: "#15803D", // darker shade for text contrast
        object: "network",
      },
      {
        label: "Custom software & dashboards",
        title: "Your whole business on *one* screen.",
        body: "Custom software, CRMs and live dashboards shaped around exactly how you work.",
        outcome: "Decisions in seconds, not spreadsheets.",
        tags: ["Custom software", "Dashboards", "CRMs", "Integrations"],
        tint: "#0284C7",
        textTint: "#0369A1", // darker shade for text contrast
        object: "dashboard",
      },
      {
        label: "Mobile apps",
        title: "Live in your customers' *pocket*.",
        body: "iOS and Android apps for bookings, orders and loyalty that people actually keep.",
        outcome: "A direct line to your customers, every day.",
        tags: ["iOS & Android", "Bookings & orders", "Loyalty"],
        tint: "#DB2777",
        textTint: "#BE185D", // darker shade for text contrast
        object: "app",
      },
      {
        label: "Websites",
        title: "A website that *sells* while you sleep.",
        body: "Lightning-fast sites with booking, payments and WhatsApp built right in.",
        outcome: "Visitors become customers, without a phone call.",
        tags: ["High-performance sites", "Booking & payments", "WhatsApp flows"],
        tint: "#0EA5A4",
        textTint: "#0F766E", // darker shade for text contrast
        object: "browser",
      },
      {
        label: "Digital marketing at scale",
        title: "Growth on *autopilot*.",
        body: "Data-driven campaigns, funnels and tracking that scale what works and cut what doesn't.",
        outcome: "Every rupee working harder than the last.",
        tags: ["Meta ads", "Funnels", "Lead generation", "Analytics"],
        tint: "#F97316",
        textTint: "#C2410C", // darker shade for text contrast
        object: "rings",
      },
      {
        label: "Brand & identity",
        title: "Unforgettable at *first* glance.",
        body: "Identity, design systems and visuals that make you the obvious premium choice.",
        outcome: "Customers trust you before you say a word.",
        tags: ["Identity", "Design systems", "Visual direction"],
        tint: "#2F5BFF",
        textTint: "#2F5BFF",
        object: "cube",
      },
      {
        label: "Content & video",
        title: "Content that *stops* the scroll.",
        body: "Reels, cinematic video and motion design with a point of view, planned and produced every month.",
        outcome: "Attention, turned into demand.",
        tags: ["Reels", "Cinematic video", "Motion design"],
        tint: "#7C5CFF",
        textTint: "#6D4AFF", // darker shade for text contrast
        object: "phone",
      },
    ],
  },

  toolkit: {
    eyebrow: "The toolkit",
    titleLines: ["Three disciplines.", "*One* builder."],
    sub: "Most people are good at one of these. Real growth happens where all three meet.",
    groups: [
      {
        name: "Intelligence",
        line: "AI that thinks, decides and acts.",
        skills: ["Agentic AI", "Custom AI agents", "Workflow automation", "WhatsApp & chat AI", "Lead qualification", "n8n"],
        tint: "#16A34A",
      },
      {
        name: "Engineering",
        line: "Software that runs the business.",
        skills: ["Mobile apps", "Custom software", "Live dashboards", "High-performance websites", "Booking & payments", "Integrations & APIs"],
        tint: "#2F5BFF",
      },
      {
        name: "Growth",
        line: "Attention, turned into revenue.",
        skills: ["Digital marketing at scale", "Meta ads", "Funnels & lead gen", "Brand identity", "Reels & cinematic video", "Content strategy"],
        tint: "#F97316",
      },
    ],
    // Large words that scroll across the section.
    marquee: ["Agentic AI", "Automation", "Mobile apps", "Custom software", "Dashboards", "Websites", "Growth marketing", "Brand", "Video"],
  },

  approach: {
    eyebrow: "Working process",
    titleLines: ["Four steps.", "No *guesswork*."],
    steps: [
      { title: "Understand", body: "I map how your business really runs: where time leaks, where customers drop off." },
      { title: "Strategy", body: "The highest-leverage moves first. Which AI, which software, which channels, and why." },
      { title: "Execute", body: "Designed, built and launched fast, with you in the loop at every step." },
      { title: "Optimize", body: "Live data shows what works. The system learns, and gets sharper every month." },
    ],
  },

  about: {
    eyebrow: "About",
    // Heading lines (wrap words in *asterisks* for the italic serif).
    headingLines: ["Entrepreneur. Builder.", "*AI-native* problem solver."],
    short: [
      "I'm Geter Mayi, an entrepreneur from Itanagar who builds the systems most businesses only talk about.",
      "AI agents, custom software, mobile apps and growth engines: designed, engineered and shipped by one person who understands both the technology and the business behind it.",
    ],
    long: [
      "I'm Geter Mayi, an entrepreneur and builder based in Itanagar, Arunachal Pradesh, working with businesses across India.",
      "I sit at a rare intersection: I can design the brand, write the strategy, engineer the software and train the AI. That means nothing gets lost between agencies, freelancers and tools. One mind sees the whole system, and builds it to work together.",
      "I'm AI-native by default. Agents, automations and LLM-powered workflows are how I think about problems, not an add-on. The result is businesses that reply in seconds, run on live data and grow without adding headcount.",
      "I'm relentlessly curious. New models, new tools, new ideas, every week, and I put them to work straight away. Alongside client work, I'm co-building MenuScan.ai, a digital menu and ordering platform for restaurants.",
    ],
    belief: "Give me a problem. I'll build the system that solves it.",
    // Orbiting chips around the portrait.
    orbit: ["AI agents", "Software", "Mobile apps", "Growth", "Brand", "Automation"],
    // Highlight slides.
    highlightsTitle: "What I bring",
    highlights: [
      { title: "Founder mindset", body: "I think like an owner. Every build has to earn its place in revenue, time saved or growth." },
      { title: "AI-native builder", body: "Agents, automations and LLM workflows are my default tools, not an afterthought." },
      { title: "End to end", body: "Strategy, design, engineering, launch. One mind across the entire stack, no hand-offs." },
      { title: "Growth operator", body: "Brand, content and performance marketing that bring real customers through the door." },
      { title: "Always learning", body: "New models and tools every week. Curiosity is the unfair advantage." },
      { title: "Building MenuScan.ai", body: "Co-building a digital menu and ordering platform for restaurants." },
    ],
    valuesTitle: "How I operate",
    values: [
      { title: "Outcomes over output", body: "Success is measured in customers, hours saved and revenue, not deliverables." },
      { title: "Simple beats clever", body: "The best system is the one your team actually uses, every day." },
      { title: "Built to last, yours to own", body: "Clean, documented work. Your code, accounts and data always belong to you." },
    ],
  },


  faqHeading: { eyebrow: "Questions", lines: ["Things people", "often *ask*."] },

  faqs: [
    { q: "What exactly is an AI agent?", a: "Think of it as a digital team member. It can reply to customers on WhatsApp or your website, answer questions, qualify leads, book appointments and update your records, instantly and around the clock, within rules you set." },
    { q: "Do you build apps, software and websites too?", a: "Yes. Mobile apps, custom software, dashboards and high-performance websites. The AI and the marketing work best when they sit on top of good software, so I build the whole stack." },
    { q: "Do I need everything at once?", a: "No. We start with the one change that frees up the most time or brings in the most customers, then build from there." },
    { q: "Is AI right for a small business?", a: "Especially for a small business. AI gives a small team the reach and speed of a much bigger one, without the payroll." },
    { q: "Do you work outside Arunachal?", a: "Yes. I'm based in Itanagar and work with businesses across the Northeast, India and beyond." },
    { q: "What does it cost?", a: "It depends on what we build. After a short conversation you'll get a clear plan and a fixed quote, so there are no surprises." },
  ],

  contact: {
    eyebrow: "Contact",
    title: "Let's talk.",
    sub: "Tell me what you'd like to automate, build or grow. I usually reply the same day.",
    formTitle: "Or write to me here",
    formSub: "A few lines is plenty. I'll come back with ideas on what AI and technology could do for you, no strings attached.",
    interests: ["Brand & content", "Website", "Mobile app", "Custom software", "AI & automation", "Marketing", "Not sure yet"],
    // "Rs" instead of the rupee symbol: that glyph is outside the Latin font subset and would load an extra ~84 KB font file.
    budgets: ["Under Rs 15,000", "Rs 15,000 – 40,000", "Rs 40,000 – 1,00,000", "Rs 1,00,000+", "Not sure yet"],
    responsePromise: "I usually reply within a few hours.",
  },

  footer: {
    title: "Ready to build something smarter?",
    titleEm: "Let's talk.",
    line: "AI agents, software, apps and growth systems for businesses that want to win.",
  },

  caseStudies: [
    {
      slug: "lynn-luxe-event-studio",
      client: "Lynn Luxe Event Studio",
      industry: "Events & décor",
      location: "Itanagar",
      year: "2025",
      summary: "Launching a new premium event studio, and making sure no enquiry ever went unanswered.",
      services: ["Brand positioning", "Content", "Meta ads", "Lead automation", "Reporting"],
      image: "",
      accent: "#14532D",
      context: [
        "Lynn Luxe was a brand-new premium event studio in Itanagar, with very little past work to show and well-known décor brands already in the market.",
        "Enquiries were arriving across Instagram, Facebook and WhatsApp, and it was hard to keep track of who had asked what.",
      ],
      approach: [
        "We leaned into what made the studio different: something luxurious, modern and a little grand. A deep green and gold identity, and the line “Crafting moments, creating memories”.",
        "Before pushing ads, we focused on content that helped people understand the studio and trust it.",
      ],
      work: [
        "Set up the Google, Facebook and Instagram presence from scratch.",
        "Planned a monthly content calendar of reels, carousels and posts.",
        "Ran Meta campaigns for couples and families in the capital region.",
        "Built a small automation with n8n and a master Google Sheet, so every enquiry is captured, tagged and followed up.",
      ],
      outcomes: [
        "Every enquiry, from any platform, now lands in one place.",
        "Each new enquiry gets a quick reply and a follow-up, even when the team is busy at an event.",
        "Content goes out on a plan instead of at the last minute.",
      ],
      metrics: [
        { value: "XX", label: "Enquiries in the first 60 days" }, // TODO: replace with real verified number
        { value: "XX%", label: "Leads followed up within minutes" }, // TODO: replace with real verified number
      ],
      gallery: [
        { image: "", caption: "Identity in deep green & gold" }, // TODO: add image
        { image: "", caption: "Monthly content" }, // TODO: add image
        { image: "", caption: "The enquiry sheet, filled automatically" }, // TODO: add image
      ],
      testimonial: {
        quote: "TODO: Real quote from Lynn Luxe, with permission.", // TODO: real quote only
        name: "TODO",
        role: "Founder, Lynn Luxe Event Studio",
        placeholder: true,
      },
    },
    {
      slug: "dental-clinics-aalo-itanagar",
      client: "Dental clinics, Aalo & Itanagar", // TODO: confirm clinic names & permission
      industry: "Healthcare",
      location: "Aalo & Itanagar",
      year: "2025",
      summary: "Helping patients get to know a clinic before their first visit, and book in a single tap.",
      services: ["Website", "Treatment pages", "WhatsApp booking"],
      image: "",
      accent: "#1E3A8A",
      context: [
        "Appointments could only be booked by phone, during clinic hours.",
        "There was no real online presence, so new patients had nothing to look at before deciding where to go.",
      ],
      approach: [
        "Healthcare is about trust, so the goal was simple: let the clinic come across online the way it does in person. Calm, clean and professional.",
        "Then remove every step between “I need a dentist” and a confirmed appointment.",
      ],
      work: [
        "A fast, mobile-first website.",
        "Clear pages for each treatment, the doctors and the clinic itself.",
        "One-tap appointment booking through WhatsApp.",
      ],
      outcomes: [
        "Patients can book any time of day, in a tap, without waiting for the phone to be answered.",
        "New patients can see the treatments, the doctors and the clinic before they visit.",
        "Built for phones first, which is where most patients are.",
      ],
      metrics: [
        { value: "XX", label: "Online bookings a month" }, // TODO: replace with real verified number
        { value: "<1 min", label: "To book an appointment" }, // TODO: verify
      ],
      gallery: [
        { image: "", caption: "Treatment pages" }, // TODO: add image
        { image: "", caption: "Doctor profiles" }, // TODO: add image
        { image: "", caption: "Booking on WhatsApp" }, // TODO: add image
      ],
      testimonial: {
        quote: "TODO: Real quote from the clinic, with permission.", // TODO: real quote only
        name: "TODO",
        role: "Dentist",
        placeholder: true,
      },
    },
  ] satisfies CaseStudy[] as CaseStudy[],

  testimonialsHeading: { eyebrow: "Kind words", lines: ["In their *words*."] },

  // TODO: real quotes only, with permission. Set placeholder:false once real.
  testimonials: [
    { quote: "TODO: Real client quote, with permission.", name: "TODO", business: "Lynn Luxe Event Studio", image: "", placeholder: true },
    { quote: "TODO: Real client quote, with permission.", name: "TODO", business: "TP Cakes & Bakes", image: "", placeholder: true },
  ] satisfies Testimonial[] as Testimonial[],

  pages: {
    work: {
      eyebrow: "Selected work",
      title: "A couple of projects I'm proud of.",
      sub: "Each one started with a conversation about what the business needed, not a list of services.",
    },
    notFound: {
      title: "This page wandered off.",
      sub: "Let's get you back somewhere useful.",
    },
  },
};

const isProd = process.env.NODE_ENV === "production";

export const whatsappHref = (text: string = site.whatsappMessage) =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;

export const telHref = `tel:${site.phone.replace(/\s/g, "")}`;

/** Testimonials visible on the live site (placeholders hidden in production). */
export const visibleTestimonials = () => site.testimonials.filter((t) => !t.placeholder || !isProd);

/** Metrics visible on the live site (placeholder "XX" numbers hidden in production). */
export const visibleMetrics = (cs: { metrics: Metric[] }) => cs.metrics.filter((m) => !m.value.includes("XX") || !isProd);
