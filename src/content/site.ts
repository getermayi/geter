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
  role: "Brand, content & growth for local businesses",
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
      { text: "I help good businesses get the" },
      { text: "attention", em: true },
      { text: "they deserve." },
    ],
    sub: "I build with AI and technology to solve real business problems, the smart way. Brand, content and marketing that bring people in. Websites, apps, dashboards and AI agents that do the heavy lifting.",
    primaryCta: "See my work",
    secondaryCta: "Get in touch",
    chips: ["New enquiry · just now", "Replied in 3 seconds", "Booked for Saturday"],
  },

  clients: {
    label: "Recently worked with",
    names: ["Lynn Luxe Event Studio", "TP Cakes & Bakes", "Siang Trust Yoga", "Dental clinics in Aalo & Itanagar"],
  },

  hello: {
    eyebrow: "Hello",
    lead: "Your work is great.",
    prefix: "Let's make sure people",
    // These words rotate in the headline.
    words: ["notice it.", "remember it.", "choose it.", "book it."],
    line: "Most businesses don't have a quality problem. They have a visibility and systems problem. I fix both, with design, marketing and AI.",
    journey: [
      { title: "Seen", body: "In the right feeds" },
      { title: "Trusted", body: "At first glance" },
      { title: "Chosen", body: "Over the rest" },
      { title: "Booked", body: "In one tap" },
    ],
  },

  services: {
    eyebrow: "What I do",
    // Heading lines (wrap a word in *asterisks* for the italic serif).
    titleLines: ["Less noise.", "More *signal*."],
    items: [
      {
        label: "Brand",
        title: "Look like the *obvious* choice.",
        body: "Identity and visuals people remember at first glance.",
        tags: ["Identity", "Design", "Guidelines"],
        tint: "#2F5BFF",
        textTint: "#2F5BFF", // darker shade for text contrast
        object: "cube",
      },
      {
        label: "Content",
        title: "Make them *stop* scrolling.",
        body: "Reels, cinematic video and posts with a point of view.",
        tags: ["Reels", "Cinematic video", "Motion"],
        tint: "#7C5CFF",
        textTint: "#6D4AFF", // darker shade for text contrast
        object: "phone",
      },
      {
        label: "Web",
        title: "One tap to *yes*.",
        body: "Fast websites and WhatsApp booking that turn interest into appointments.",
        tags: ["Websites", "Booking", "WhatsApp flows"],
        tint: "#0EA5A4",
        textTint: "#0F766E", // darker shade for text contrast
        object: "browser",
      },
      {
        label: "Mobile apps",
        title: "Your business, in their *pocket*.",
        body: "Fast, beautiful iOS and Android apps people actually keep.",
        tags: ["iOS & Android", "App design", "Launch"],
        tint: "#DB2777",
        textTint: "#BE185D", // darker shade for text contrast
        object: "app",
      },
      {
        label: "Software",
        title: "Run it all from *one* screen.",
        body: "Custom software and live dashboards built around how you work.",
        tags: ["Custom software", "Dashboards", "Integrations"],
        tint: "#0284C7",
        textTint: "#0369A1", // darker shade for text contrast
        object: "dashboard",
      },
      {
        label: "AI agents",
        title: "A team that *never* sleeps.",
        body: "Custom agentic AI and workflow automation that replies, follows up and gets work done.",
        tags: ["Agentic AI", "AI agents", "Workflow automation", "n8n"],
        tint: "#16A34A",
        textTint: "#15803D", // darker shade for text contrast
        object: "network",
      },
      {
        label: "Growth",
        title: "Digital marketing at *scale*.",
        body: "Campaigns, funnels and tracking that grow with you. Every rupee accounted for.",
        tags: ["Meta ads", "Lead generation", "Analytics"],
        tint: "#F97316",
        textTint: "#C2410C", // darker shade for text contrast
        object: "rings",
      },
    ],
  },

  capabilities: [
    "AI agents",
    "Agentic AI",
    "Workflow automation",
    "Mobile apps",
    "Custom software",
    "Dashboards",
    "Websites",
    "Brand identity",
    "Reels & video",
    "Digital marketing",
    "Meta ads",
    "n8n",
  ],

  approach: {
    eyebrow: "Working process",
    titleLines: ["Four steps.", "No *guesswork*."],
    steps: [
      { title: "Understand", body: "Your business, your customers, your goals. I listen first." },
      { title: "Strategy", body: "A clear plan: what to do, in what order, and why." },
      { title: "Execute", body: "Built properly, shipped fast, with you in the loop." },
      { title: "Optimize", body: "Read the numbers. Sharpen what works. Repeat." },
    ],
  },

  about: {
    eyebrow: "About",
    // Heading lines (wrap words in *asterisks* for the italic serif).
    headingLines: ["Entrepreneur by nature.", "*Curious* by default."],
    short: [
      "I'm Geter, an entrepreneur from Itanagar who learns something new every single day.",
      "I build AI and technology to solve problems the best way possible: apps, custom software, AI agents and marketing that scales. Then I make it simple enough to keep working.",
    ],
    long: [
      "I'm Geter Mayi, an entrepreneur based in Itanagar, Arunachal Pradesh.",
      "I'm curious about everything: how businesses grow, how people decide, how AI is changing the way we work. I learn something new almost every day, and put it to use straight away.",
      "My favourite thing is a real problem. A business that's brilliant at its craft but invisible online. Enquiries slipping away at midnight. Ads with no clear return. I look at it from every angle and build what fixes it: AI agents and automated workflows, mobile apps, custom software and dashboards, and digital marketing that works at scale.",
      "Alongside client work, I'm building MenuScan.ai, a digital menu and ordering system for restaurants.",
    ],
    belief: "Give me a problem. I'll find the system that solves it.",
    valuesTitle: "What drives me",
    values: [
      { title: "Curiosity", body: "New tools, new ideas, every day. Learning is the job." },
      { title: "Problems first", body: "Tools change. The goal doesn't: solve the real problem." },
      { title: "Keep it simple", body: "If it isn't simple, it won't last." },
    ],
  },

  faqHeading: { eyebrow: "Questions", lines: ["Things people", "often *ask*."] },

  faqs: [
    { q: "What kind of businesses do you work with?", a: "Mostly local and growing businesses: clinics, cafés, salons, studios, academies, bakeries, event and retail brands. If you serve customers in a city or region, we'll probably get along." },
    { q: "Do you build apps, software and AI agents?", a: "Yes. Alongside brand and marketing, I build mobile apps, custom software and dashboards, and custom AI agents that automate real workflows, from replying to enquiries to running reports." },
    { q: "Do I need everything you offer?", a: "Not at all. Most people start with one thing, often a website or content, and add more only if it makes sense." },
    { q: "Do you work outside Arunachal?", a: "Yes. I'm based in Itanagar and happily work with businesses across the Northeast and the rest of India." },
    { q: "How long before I see a difference?", a: "Things like instant replies and easier booking help right away. Content and ads tend to build momentum over two to three months." },
    { q: "What does it cost?", a: "It depends on what you need. After a short conversation I'll share a clear plan and a fixed quote, so there are no surprises." },
  ],

  contact: {
    eyebrow: "Contact",
    title: "Let's talk.",
    sub: "Tell me a little about your business and what you'd like to change. I usually reply the same day.",
    formTitle: "Or write to me here",
    formSub: "A few lines is plenty. I'll get back to you with some thoughts, no strings attached.",
    interests: ["Brand & content", "Website", "Mobile app", "Custom software", "AI & automation", "Marketing", "Not sure yet"],
    // "Rs" instead of the rupee symbol: that glyph is outside the Latin font subset and would load an extra ~84 KB font file.
    budgets: ["Under Rs 15,000", "Rs 15,000 – 40,000", "Rs 40,000 – 1,00,000", "Rs 1,00,000+", "Not sure yet"],
    responsePromise: "I usually reply within a few hours.",
  },

  footer: {
    title: "Have something in mind?",
    titleEm: "Let's talk.",
    line: "Brand, content, websites and the small systems that help a business grow.",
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
      heading: "Recent *work*",
      moreLink: "Want to see more, or talk about yours? Get in touch",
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
