export type SiteProject = {
  title: string;
  category: string;
  period: string;
  image: string;
  imageAlt: string;
  details: string[];
};

export type SiteService = {
  title: string;
  icon: "water" | "road" | "building";
  image: string;
  description: string;
  steps: string[];
};

export type SiteContent = {
  brandName: string;
  brandImage: string;
  navigation: { home: string; about: string; construction: string; trading: string; projects: string; contact: string; quote: string; admin: string };
  seo: { title: string; description: string };
  footer: { quickLinks: string; contactHeading: string; locationHeading: string; mapCaption: string; privacy: string; terms: string; copyrightYear: string; rights: string };
  form: { button: string; eyebrow: string; title: string; intro: string; closeLabel: string; honeypot: string; name: string; email: string; phone: string; codeTitle: string; phonePlaceholder: string; phoneTitle: string; details: string; send: string; pending: string; success: string; error: string; networkError: string };
  hero: { eyebrow: string; title: string; lead: string; primaryButton: string; secondaryButton: string; image: string };
  stats: { value: string; label: string }[];
  about: { eyebrow: string; title: string; paragraphs: string[]; metrics: { value: string; label: string }[] };
  team: { heading: string; name: string; role: string; description: string; areasHeading: string; areas: string[] };
  vision: { heading: string; text: string };
  mission: { heading: string; items: string[] };
  values: { heading: string; text: string };
  construction: { eyebrow: string; title: string; lead: string; learnMore: string; howItWorks: string };
  services: SiteService[];
  trading: { eyebrow: string; title: string };
  sectors: { name: string; items: string[] }[];
  portfolio: { eyebrow: string; title: string; projects: SiteProject[] };
  contact: { eyebrow: string; title: string; callLabel: string; email: string; phones: string[]; address: string };
  socials: { linkedin: string; whatsapp: string; x: string; youtube: string; tiktok: string };
};

const waterImage = "https://images.unsplash.com/photo-1609867271967-a82f85c48531?auto=format&fit=crop&fm=jpg&q=80&w=1600";
const roadImage = "https://images.unsplash.com/photo-1772852340517-b11ec88979fc?auto=format&fit=crop&fm=jpg&q=80&w=1600";
const buildingImage = "https://images.unsplash.com/photo-1793198494554-879256b2f932?auto=format&fit=crop&fm=jpg&q=80&w=1600";
const irrigationImage = "https://images.unsplash.com/photo-1789503801949-bbe7e6f1ac63?auto=format&fit=crop&fm=jpg&q=80&w=1600";

export const DEFAULT_SITE_CONTENT: SiteContent = {
  brandName: "Sample Construction and Trading PLC",
  brandImage: "/images/sample-logo.png",
  navigation: { home: "Home", about: "About Us", construction: "Construction Division", trading: "Trading Division", projects: "Projects", contact: "Contact Us", quote: "Get a Quote", admin: "Admin" },
  seo: { title: "Sample Construction and Trading PLC", description: "Construction, civil engineering and trading services in Ethiopia." },
  footer: { quickLinks: "Quick Links", contactHeading: "Contact", locationHeading: "Location", mapCaption: "Map link coming soon", privacy: "Privacy Policy", terms: "Terms of Service", copyrightYear: "2026", rights: "All Rights Reserved." },
  form: { button: "Request a Consultation", eyebrow: "Let's talk", title: "Request a Consultation", intro: "Tell us about your project and our team will get back to you.", closeLabel: "Close consultation form", honeypot: "Leave this field empty", name: "Your name", email: "Email address", phone: "Phone number", codeTitle: "Choose a flagged country code or type one, such as +358.", phonePlaceholder: "900 000 000", phoneTitle: "Enter your phone number without the country calling code.", details: "Project details", send: "Send request", pending: "Sending…", success: "Your consultation request has been sent.", error: "Your request could not be sent. Please try again.", networkError: "We couldn’t reach the email service. Please try again later." },
  hero: {
    eyebrow: "Engineering Ethiopia's Future",
    title: "Building Reliable Infrastructure for Tomorrow",
    lead: "Delivering quality infrastructure, sustainable water works, road and building construction across Ethiopia.",
    primaryButton: "Our Construction Services",
    secondaryButton: "Explore Projects",
    image: "https://images.unsplash.com/photo-1793198494554-879256b2f932?auto=format&fit=crop&fm=jpg&q=80&w=1800",
  },
  stats: [
    { value: "500m³+", label: "Reservoir Capacity" },
    { value: "150km+", label: "Water Pipelines" },
    { value: "Class-A", label: "Civil Engineering" },
    { value: "100%", label: "Safety Commitment" },
  ],
  about: {
    eyebrow: "Who We Are",
    title: "A Solid Foundation in Civil Engineering & Trading",
    paragraphs: [
      "Sample Construction and Trading PLC is an Ethiopian construction and trading company based in Addis Ababa, serving public institutions and private clients across Ethiopia.",
      "Licensed in civil construction, water works, road and building construction, site preparation, and international import and export, Sample Construction and Trading PLC serves clients across Ethiopia.",
      "Sample Construction and Trading PLC delivers water supply, reservoir, pipeline, irrigation, road, and building projects, alongside dependable trading services for public institutions and private clients.",
    ],
    metrics: [
      { value: "ETB 150,000", label: "Registered Capital" },
      { value: "2018 E.C.", label: "Established" },
      { value: "Water Works & Civil", label: "Core Specialization" },
      { value: "Import & Export", label: "Global Trading" },
    ],
  },
  team: {
    heading: "Sample Leadership",
    name: "Sample Project Team",
    role: "Construction · Engineering · Trading",
    description: "Our sample team brings together project planning, engineering, site coordination, and supply experience to deliver reliable work.",
    areasHeading: "Areas of Work",
    areas: ["Water Supply Infrastructure", "Road and Building Construction", "Import and Export Trading", "Construction Management"],
  },
  vision: {
    heading: "Our Vision",
    text: "To become one of Ethiopia's most trusted and competitive multi-sector construction and trading companies by delivering quality infrastructure and supply solutions that contribute to sustainable national development.",
  },
  mission: {
    heading: "Our Mission",
    items: [
      "Deliver high-quality water, road, building, and civil construction projects safely and on schedule.",
      "Maintain the highest engineering standards and superior workmanship across all project phases.",
      "Provide reliable import, export, and wholesale supply of construction materials, industrial machinery, and vehicles.",
      "Ensure complete customer satisfaction through transparent communication and accountability.",
      "Promote safe, environmentally responsible working practices across all operational sites.",
      "Build long-term strategic partnerships with public institutions and private clients across Ethiopia.",
    ],
  },
  values: {
    heading: "Core Values",
    text: "Integrity, professionalism, accountability, quality, teamwork, transparency, customer satisfaction, and safety.",
  },
  construction: {
    eyebrow: "What We Build",
    title: "Construction & Civil Engineering",
    lead: "Practical solutions, certified engineering and disciplined delivery across Ethiopia.",
    learnMore: "Learn more",
    howItWorks: "How it works",
  },
  services: [
    {
      title: "Water Works", icon: "water", image: waterImage,
      description: "Urban and rural water schemes, pump houses, reservoirs, pipelines and HDPE/steel networks.",
      steps: ["Assess water demand, source, and site conditions.", "Plan the intake, pumping, storage, and distribution network.", "Install reservoirs, pumps, and transmission and distribution pipelines.", "Test system flow and operation before handover."],
    },
    {
      title: "Road Works", icon: "road", image: roadImage,
      description: "Earthworks, road surfacing, drainage systems, excavation and municipal infrastructure.",
      steps: ["Survey the route, ground conditions, and drainage needs.", "Clear, shape, and compact the road subgrade.", "Build pavement layers, surface, and drainage structures.", "Inspect the finished road and complete handover."],
    },
    {
      title: "Building Works", icon: "building", image: buildingImage,
      description: "Commercial, residential and institutional buildings constructed to strict standards.",
      steps: ["Confirm project requirements, design, and site conditions.", "Prepare the site and construct foundations and structural frame.", "Complete walls, roofing, utilities, and finishes.", "Inspect the building and prepare it for handover."],
    },
  ],
  trading: { eyebrow: "Trading Division", title: "Licensed Import, Export & Wholesale Trading" },
  sectors: [
    { name: "Construction Materials", items: ["Bulk cement supply", "Reinforcement bars", "Pipes and fittings"] },
    { name: "Metals & Minerals", items: ["Galvanized sheet metals", "Structural pipes", "Construction components"] },
    { name: "Industrial Machinery", items: ["Water pumps", "Diesel generators", "Agricultural equipment"] },
    { name: "Commercial Vehicles", items: ["Cargo trucks", "Concrete mixers", "Construction machinery"] },
  ],
  portfolio: {
    eyebrow: "Sample Portfolio",
    title: "Example Projects",
    projects: [
      { title: "Sample Water Supply Project", category: "Water Works", period: "Illustrative sample project", image: waterImage, imageAlt: "Sample water infrastructure construction photo", details: ["Water storage and distribution infrastructure.", "Pump stations, pipelines, and related civil works.", "Site coordination, quality checks, and project handover."] },
      { title: "Sample Road Works Project", category: "Road Works", period: "Illustrative sample project", image: roadImage, imageAlt: "Sample road construction photo", details: ["Road grading, surfacing, and drainage works.", "Site preparation and traffic access planning.", "Quality checks and coordinated project delivery."] },
      { title: "Sample Building Project", category: "Building Works", period: "Illustrative sample project", image: buildingImage, imageAlt: "Sample building construction photo", details: ["Structural construction and building services.", "Material coordination and schedule planning.", "Finishing, inspection, and client handover."] },
      { title: "Sample Irrigation Project", category: "Irrigation", period: "Illustrative sample project", image: irrigationImage, imageAlt: "Sample irrigation construction photo", details: ["Water resource planning and distribution infrastructure.", "Pipeline and control structure construction.", "Site coordination and completion checks."] },
    ],
  },
  contact: {
    eyebrow: "Start a conversation",
    title: "Have a project in mind?",
    callLabel: "Call",
    email: "sample@example.com",
    phones: ["+251 900 000 000"],
    address: "Bole Sub-City, Woreda 14, Addis Ababa, Ethiopia",
  },
  socials: { linkedin: "", whatsapp: "", x: "", youtube: "", tiktok: "" },
};
