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
    // Words with `em: true` are set in the italic serif.
    headline: [
      { text: "I build AI and software that help businesses" },
      { text: "grow.", em: true },
    ],
    sub: "I'm Geter, an entrepreneur from Itanagar. I design and build AI agents, apps, custom software and the marketing around them, so small teams can do a lot more with a lot less.",
    primaryCta: "Get in touch",
    secondaryCta: "What I do",
    // Lines "typed" in the hero's terminal strip.
    terminal: ["building menuscan.ai", "deploying ai-agent --channel whatsapp", "syncing live dashboard", "automating follow-ups"],
  },

  clients: {
    label: "Worked with",
    names: ["Lynn Luxe Event Studio", "TP Cakes & Bakes", "Siang Trust Yoga", "Dental clinics in Aalo & Itanagar"],
  },

  services: {
    eyebrow: "What I do",
    // Heading lines (wrap a word in *asterisks* for the italic serif).
    titleLines: ["Four things,", "done *properly*."],
    items: [
      {
        label: "AI agents & automation",
        body: "Assistants that reply to customers, qualify leads, book appointments and take care of repetitive work, day and night.",
        tags: ["Agentic AI", "WhatsApp AI", "n8n"],
        tint: "#16A34A",
        object: "network",
      },
      {
        label: "Custom software & dashboards",
        body: "Internal tools, CRMs and live dashboards shaped around how your business actually works.",
        tags: ["Web apps", "CRMs", "Integrations"],
        tint: "#0284C7",
        object: "dashboard",
      },
      {
        label: "Mobile apps & websites",
        body: "Fast apps and websites with booking, payments and WhatsApp built in.",
        tags: ["iOS & Android", "Next.js", "Payments"],
        tint: "#DB2777",
        object: "app",
      },
      {
        label: "Brand & growth",
        body: "Identity, content and ads that bring the right people in, measured and improved every month.",
        tags: ["Brand", "Reels", "Meta ads"],
        tint: "#F97316",
        object: "rings",
      },
    ],
  },

  approach: {
    eyebrow: "How I work",
    titleLines: ["Simple process.", "No *guesswork*."],
    steps: [
      { title: "Understand", body: "How your business runs, and where time and customers slip away." },
      { title: "Strategy", body: "The few changes that matter most, in the right order." },
      { title: "Execute", body: "Built and launched quickly, with you in the loop." },
      { title: "Optimize", body: "Measured and improved, month after month." },
    ],
  },

  about: {
    eyebrow: "About",
    // Heading lines (wrap words in *asterisks* for the italic serif).
    headingLines: ["Entrepreneur, builder,", "*always* curious."],
    short: [
      "I'm Geter Mayi, an entrepreneur from Itanagar, Arunachal Pradesh. I enjoy solving business problems with technology, and AI has become my favourite tool for it.",
      "I usually work end to end: the idea, the design, the build and the launch. Fewer hand-offs, fewer things lost in between.",
    ],
    now: "Co-building MenuScan.ai, a digital menu and ordering platform for restaurants.",
    long: [
      "I'm Geter Mayi, an entrepreneur based in Itanagar, Arunachal Pradesh, working with businesses across India.",
      "I build AI agents, custom software, mobile apps and websites, and look after the brand and marketing around them. Because one person sees the whole picture, everything is built to work together.",
      "I'm curious by nature. New models and tools appear every week, and I enjoy finding the ones that genuinely help a business, then putting them to work.",
    ],
    valuesTitle: "What I care about",
    values: [
      { title: "Results over deliverables", body: "What counts is customers, hours saved and revenue." },
      { title: "Simple over clever", body: "The best system is the one your team actually uses." },
      { title: "Yours to own", body: "Your code, accounts and data always belong to you." },
    ],
  },

  faqHeading: { eyebrow: "Questions", lines: ["Common *questions*."] },

  faqs: [
    { q: "What exactly is an AI agent?", a: "A digital team member. It replies to customers on WhatsApp or your website, answers questions, qualifies leads and books appointments, instantly and around the clock, within rules you set." },
    { q: "Do I need everything at once?", a: "No. We start with the one change that saves the most time or brings in the most customers, then build from there." },
    { q: "Is AI worth it for a small business?", a: "Often more than for a big one. It gives a small team the speed and reach of a much larger one." },
    { q: "Do you work outside Arunachal?", a: "Yes. I'm based in Itanagar and work with businesses across the Northeast, India and beyond." },
    { q: "What does it cost?", a: "It depends on what we build. After a short conversation you get a clear plan and a fixed quote." },
  ],

  contact: {
    eyebrow: "Contact",
    title: "Let's talk.",
    sub: "Tell me what you'd like to automate, build or grow. I usually reply the same day.",
    formTitle: "Or write to me here",
    formSub: "A few lines is plenty. I'll reply with honest thoughts on what could help, no strings attached.",
    interests: ["Brand & content", "Website", "Mobile app", "Custom software", "AI & automation", "Marketing", "Not sure yet"],
    // "Rs" instead of the rupee symbol: that glyph is outside the Latin font subset and would load an extra ~84 KB font file.
    budgets: ["Under Rs 15,000", "Rs 15,000 – 40,000", "Rs 40,000 – 1,00,000", "Rs 1,00,000+", "Not sure yet"],
    responsePromise: "I usually reply within a few hours.",
  },

  footer: {
    title: "Have something in mind?",
    titleEm: "Let's talk.",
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
