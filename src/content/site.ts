export const site = {
  name: "MONOFIX Packaging Solutions",
  legalName: "MONOFIX Solutions LLP",
  tagline: "Innovative Packaging Solutions that mean Business !!",
  hashtags: ["Packaging", "Innovation", "Sustainability"],
  email: "anees.cementwala@monofix.co.in",
  emails: ["anees.cementwala@monofix.co.in", "barun.banerjee@monofix.co.in"],
  phone: "9820026080",
  phoneHref: "tel:+919820026080",
  phones: [
    { label: "9820026080", href: "tel:+919820026080" },
    { label: "9871165436", href: "tel:+919871165436" },
  ],
  linkedin: "https://www.linkedin.com/company/monofix-packaging-solutions/",
  responseTime: "Get in touch… we respond within 24 hours, or earlier.",
  address: {
    line1: "INNOV8 Solitaire Park",
    line2: "Andheri East, Mumbai 400093",
  },
  gst: "27ACFFM0048P1ZW",
  locations: ["Mumbai", "NCR", "Pune", "Jakarta", "USA", "EU", "UK"],
  domains: ["monofix.in", "monofixllp.com", "monofixpackaging.com"],
};

export const teamLead =
  "Five complementary experts on Packaging, together in one team! … Driving this transformation end-to-end !!";

const marico = { src: "/about/logos/marico.webp", alt: "Marico" };
const adityaBirla = { src: "/about/logos/Aditya_Birla.webp", alt: "Aditya Birla" };
const iip = {
  src: "/about/logos/Indian_Institute_of_Packaging_Logo.svg",
  alt: "Indian Institute of Packaging",
  caption: "Indian Institute of Packaging\nMumbai",
};

export const team = [
  {
    name: "Paul E. Prakash",
    listName: "Paul Prakash",
    listOrder: 1,
    initials: "PP",
    role: "Packaging & Machinery",
    roleIcon: "cog" as const,
    photo: "/about/team/paul.jpg",
    linkedin: "https://www.linkedin.com/in/paul-e-prakash-95975310",
    summary: "4 decades of experience, 25 years as Head of Packaging",
    sectors: "Machinery | FMCG | Food | Personal Care | Chemicals",
    companies: "Marico | Reliance | Dabur | Pidilite | Empress Tin | Mechelonic | Vidyut Metallics | Petrosil Oil",
    companyLogos: [
      marico,
      { src: "/about/logos/reliance.jpg", alt: "Reliance Retail" },
      { src: "/about/logos/dabur.png", alt: "Dabur" },
      { src: "/about/logos/pidilite.png", alt: "Pidilite" },
    ],
    experienceNote: "Empress Tin | Mechelonic\nVidyut Metallics\nPetrosil Oil",
    credential: "B.E. (I&P) (Manipal Inst of Tech.) M.M.M.",
    education: {
      src: "/about/logos/manipal uni.webp",
      alt: "Manipal Academy of Higher Education",
      caption: "B.E. (I&P) (Manipal Inst of Tech.)\nM.M.M.",
    },
  },
  {
    name: "Krishnaprakash Iyer",
    listName: "Prakash Iyer",
    listOrder: 2,
    initials: "KI",
    role: "Packaging R&D",
    roleIcon: "flask" as const,
    photo: "/about/team/prakash.jpg",
    linkedin: "https://www.linkedin.com/in/krishnaprakash-iyer-17228813",
    summary: "End-to-end packaging R&D expertise",
    sectors: "FMCG | Devices | Cosmetics | Hospitality",
    companies: "Marico | Unilever (India, China, UK)",
    companyLogos: [marico, { src: "/about/logos/unilever.webp", alt: "Unilever" }],
    experienceNote: "Unilever: India, China, UK",
    credential: "Indian Institute of Packaging Mumbai",
    education: iip,
  },
  {
    name: "Barun Banerjee",
    listName: "Barun Banerjee",
    listOrder: 3,
    initials: "BB",
    role: "Development & Sustainability",
    roleIcon: "leaf" as const,
    photo: "/about/team/barun.jpg",
    linkedin: "https://www.linkedin.com/in/barunbanerjee",
    summary: "Packaging Development & Sustainability",
    sectors: "FMCG | Cosmetics | Pharma",
    companies: "Nestlé | Oriflame | Ranbaxy | Himalaya",
    companyLogos: [
      { src: "/about/logos/nestle.svg", alt: "Nestlé" },
      { src: "/about/logos/oriflame.png", alt: "Oriflame" },
      { src: "/about/logos/ranbaxy.png", alt: "Ranbaxy" },
      { src: "/about/logos/The_Himalaya_Drug_Company_logo.svg.webp", alt: "Himalaya" },
    ],
    experienceNote: "Nestle R&D: India, South Asia, Singapore.",
    credential: "Indian Institute of Packaging Mumbai",
    education: iip,
  },
  {
    name: "Ashutosh S. Anmadwar",
    listName: "Ashutosh Anmadwar",
    listOrder: 4,
    initials: "AA",
    role: "Plastics & Packaging",
    roleIcon: "hexagon" as const,
    photo: "/about/team/ashutosh.jpg",
    linkedin: "https://www.linkedin.com/in/ashutoshanmadwar",
    summary: "Packaging Development, Moulds, Plastics & Operational Excellence",
    sectors: "FMCG | Personal & Home care | Retail | Manufacturing",
    companies: "Marico | Aditya Birla | Golden Era",
    companyLogos: [marico, adityaBirla, { src: "/about/logos/golden-era.png", alt: "Golden Era Group of Companies" }],
    credential: "CIPET Chennai",
    education: { src: "/about/logos/cipet.jpg", alt: "CIPET", caption: "Chennai", kicker: "C I P E T" },
  },
  {
    name: "Anees Cementwala",
    listName: "Anees Cementwala",
    listOrder: 5,
    initials: "AC",
    role: "Consumer-centric Design",
    roleIcon: "pen" as const,
    photo: "/about/team/anees.jpg",
    linkedin: "https://www.linkedin.com/in/aneescementwala",
    summary: "Consumer-centric Design and Innovation",
    sectors: "Design | Research | Branding | Retail | Media",
    companies: "Marico | Aditya Birla | Atlas | Times of India",
    companyLogos: [
      marico,
      adityaBirla,
      { src: "/about/logos/the-times-of-india.png", alt: "The Times of India" },
      { src: "/about/logos/atlas skilltech uni.png", alt: "Atlas SkillTech University" },
    ],
    credential: "IIT Bombay",
    education: {
      src: "/about/logos/Indian_Institute_of_Technology_Bombay_Logo.webp",
      alt: "Indian Institute of Technology Bombay",
      caption: "Indian Institute of Technology Bombay",
      kicker: "Product Designer + Architect",
      dark: true,
    },
  },
] as const;

export const teamList = [...team].sort((a, b) => a.listOrder - b.listOrder);

export const teamHighlights = [
  "250 years of combined experience.",
  "Spanning: FMCG, Chemicals, Lubricants, Retail & Pharma.",
  "Proven expertise of launching fresh Products and Brands from scratch.",
] as const;

export const heroStats = [
  { value: "250+", label: "years of combined Experience" },
  { value: "20+", label: "Leading Organisations" },
  { value: "6", label: "Service Verticals" },
  { value: "10+", label: "Countries with delighted Customers" },
] as const;

/** Home banners live in `public/home/`. Replace a file with the same name to swap a slide. */
export const homeSlides = [
  {
    src: "/home/one-carousel.jpg",
    mobileSrc: "/home/one-carousel-mobile.png",
    alt: "Innovative packaging solutions that mean business",
    mobilePosition: "center 16%",
  },
  {
    src: "/home/twoo-carousel.png",
    mobileSrc: "/home/twoo-carousel-mobilee.png",
    alt: "From a complex packaging problem to a launch that grows the brand",
    mobilePosition: "center 50%",
  },
  {
    src: "/home/three-carousel.png",
    mobileSrc: "/home/three-carousel-mobile.png",
    alt: "Innovative packaging solutions — a clear path through complexity",
    mobilePosition: "center 22%",
  },
  {
    src: "/home/four-carousel.png",
    mobileSrc: "/home/four-carousel-mobile.png",
    alt: "Innovative packaging solutions that mean business",
    mobilePosition: "center 20%",
  },
  {
    src: "/home/five-carousel.png",
    mobileSrc: "/home/five-carousel-mobile.png",
    alt: "Smarter, sustainable, impactful packaging",
    mobilePosition: "center 14%",
  },
  {
    src: "/home/six-carousel.png",
    mobileSrc: "/home/six-carousel-mobile.png",
    alt: "Over 70 percent of consumers prefer sustainable packaging",
    mobilePosition: "center 20%",
  },
] as const;

export const nav = [
  { href: "/#about", id: "about", label: "About" },
  { href: "/#why", id: "why", label: "Why MONOFIX" },
  { href: "/#services", id: "services", label: "Services" },
  { href: "/#gallery", id: "gallery", label: "Gallery" },
  { href: "/#sustainability", id: "sustainability", label: "Sustainability" },
  { href: "/#testimonials", id: "testimonials", label: "Clients" },
  { href: "/#insights", id: "insights", label: "Insights" },
  { href: "/#casestudies", id: "casestudies", label: "Case studies" },
  { href: "/#contact", id: "contact", label: "Contact" },
];

export const services = [
  {
    slug: "new-packaging-development",
    number: "01",
    title: "New Packaging Development",
    short: "NPD from brief to a launch-ready pack — structure, materials and brand presence.",
    body: "Help your team in NPD: new product design and development. We take a brief through research, structure, graphics and supplier-ready specifications so the pack is right first time.",
    points: [
      "New pack architecture and material selection",
      "Retail and consumer-led design directions",
      "Specification writing for suppliers and converters",
      "Support through trials, tooling and launch",
    ],
  },
  {
    slug: "cost-savings",
    number: "02",
    title: "Cost Savings, Value Engineering",
    short: "End-to-end cost and value work with a focus on secondary packaging.",
    body: "We identify and implement cost-saving and optimisation projects without stripping quality. Secondary packaging, pallet layouts and material choices are typical levers.",
    points: [
      "Focus on secondary packaging efficiency",
      "Material optimisation and pack-count logic",
      "Pallet, transit and warehouse layout savings",
      "Value engineering that holds up in production",
    ],
  },
  {
    slug: "audit-quality",
    number: "03",
    title: "Audit & Quality",
    short: "Third-party audits, boots-on-the-ground checks and first-time-right quality.",
    body: "Outsourcing specification writing, auditing your third-party partners, or putting boots-on-the-ground. Quality systems that travel across plants and geographies.",
    points: [
      "Packaging and operations audits",
      "Supplier and converter assessments",
      "GMP and quality-system support",
      "Rapid technical support when lines fail",
    ],
  },
  {
    slug: "design-engineering",
    number: "04",
    title: "3D Design, Engineering, CAE & Artworks",
    short: "3D design, CAE/FEA simulations, graphics and colour-true artworks.",
    body: "Structural design backed by predictive modelling (CAE/FEA), plus graphics and artwork colour optimisation so what you approve is what ships.",
    points: [
      "3D design and engineering",
      "Predictive modelling CAE / FEA",
      "Graphics, artworks and colour optimisation",
      "Prototypes that survive real supply-chain loads",
    ],
  },
  {
    slug: "sustainability",
    number: "05",
    title: "Sustainability",
    short: "Mono-material, PCR, circularity, PPWR and EPR — packaging that protects the planet.",
    body: "Find alternative sustainable solutions that still work on line and on shelf: virgin plastic reduction, PCR in rigid and flexible packs, and PPWR / EPR compliance.",
    points: [
      "Mono-material structures and virgin plastic reduction",
      "Plastic circularity and PCR in rigid and flexible packaging",
      "PPWR / EPR — extended producer responsibility compliance",
      "Machine selection for mono-material flexible lines",
    ],
  },
  {
    slug: "resourcing",
    number: "06",
    title: "Resourcing",
    short: "Packaging expertise on tap when your team hits a peak or a gap.",
    body: "Support your company in managing peak-time resource crunch by providing manpower and expertise to help run projects — in India, USA, Europe and beyond.",
    points: [
      "Surge capacity for NPD and launch programmes",
      "Embedded packaging specialists",
      "Specification writing and project running",
      "Coverage across Mumbai, NCR, Pune, Jakarta, USA, EU and UK",
    ],
  },
] as const;

export const whyTable = {
  lead: "Your End-to-End partner, till successful Launch !",
  columns: [
    { id: "agency", label: "Design house / Ad. agency" },
    { id: "monofix", label: "MONOFIX", featured: true },
    { id: "vendor", label: "Vendor / Engineering co." },
  ],
  rows: [
    { capability: "NPD Brainstorming", agency: true, monofix: true, vendor: false },
    { capability: "Creative concepts", agency: true, monofix: true, vendor: false },
    { capability: "Designing", agency: true, monofix: true, vendor: false },
    { capability: "Label Graphics", agency: true, monofix: true, vendor: false },
    { capability: "Engineering + Testing Lab", agency: false, monofix: true, vendor: false },
    { capability: "Predictive Modelling CAE / FEA", agency: false, monofix: true, vendor: false },
    { capability: "Mould-making", agency: false, monofix: true, vendor: true },
    { capability: "Machinery, Filling", agency: false, monofix: true, vendor: true },
    { capability: "Production", agency: false, monofix: true, vendor: true },
    { capability: "Cost Optimisation", agency: false, monofix: true, vendor: true },
    { capability: "Vendor Management", agency: false, monofix: true, vendor: true },
    { capability: "Retail, POP", agency: false, monofix: true, vendor: false },
    { capability: "Training, Hand-holding", agency: false, monofix: true, vendor: false },
    { capability: "End-to-End Expertise", agency: false, monofix: true, vendor: false, emphasize: true },
  ],
} as const;

export const sustainabilityPoints = [
  {
    title: "Mono-material structure",
    text: "Virgin plastic reduction through simpler, recyclable structures.",
  },
  {
    title: "Plastic circularity",
    text: "Closing the loop — design that can come back as packaging again.",
  },
  {
    title: "PCR in rigid and flexible packaging",
    text: "Post-consumer resin where it is technically and commercially viable.",
  },
  {
    title: "PPWR / EPR compliance",
    text: "Extended producer responsibility — data organised and portal-ready.",
  },
  {
    title: "Line-ready mono-material",
    text: "Machine selection so flexible lines can actually run the new structure.",
  },
];

export const testimonials = [
  {
    title: "A partner we can rely on in complex and critical situations",
    quote:
      "Over the past year, MONOFIX has become a valuable extension of our R&D and Quality teams, combining deep technical expertise with practical execution, helping resolve complex challenges on the ground across multiple countries, through both their experience and extensive network. What sets MONOFIX apart is their ability to… consistently bring solutions, not just recommendations.",
    role: "Kuvendren Pillay, Sr. R&D Director EVERMARK",
  },
  {
    title: "MONOFIX Fast-Tracked Our EU PPWR Compliance with Outstanding Clarity and Speed",
    quote:
      "MONOFIX provided a comprehensive gap analysis against EU PPWR Article 5 and REACH obligations! They clearly identified compliance risks and documentation gaps, significantly reducing the time spent chasing on suppliers. Their independent review gave us a clear action plan, detailed reports, and supplier scorecards, enabling a proactive approach to address gaps before regulatory reporting deadlines with absolute confidence!",
    role: "Martin Settle, Packaging Sustainability, Vestacy UK.",
  },
];

/** Client names for the testimonials ticker. Text only — no logos. */
export const clientNames = [
  "Elida Beauty",
  "Suave Brands",
  "DCM Shriram",
  "Pernod Ricard",
  "Continental Coffee",
  "Dhampur Bio-Organics",
  "Evermark",
  "Vestacy",
  "Unilever",
  "Marico",
  "Purplle",
  "Gulf Oil",
] as const;

export const insightTopics = [
  {
    title: "“Packaging for Dummies” — de-mystifying packaging",
    text: "A clear series for marketers, founders and operations teams who need the language of pack without the jargon.",
  },
  {
    title: "Sustainability versus green-washing",
    text: "What actually counts under PPWR and EPR — and what is only a claim.",
  },
  {
    title: "Case studies: where packaging sells more than the product",
    text: "When structure, colour and shelf blocking do the commercial work.",
  },
  {
    title: "Zero packaging as a concept",
    text: "When less pack is the brief, and when it is not.",
  },
  {
    title: "Packaging as a multi-4-tasker",
    text: "Brand-building + USP advertising + shelf-appeal + protection — in one object.",
  },
  {
    title: "Packaging nuances across industries",
    text: "FMCG, beauty, beverage, AlcoBev and food each fail in different ways.",
  },
  {
    title: "Master-class guests",
    text: "MD / CMO / CTO-R&D / IIP experts — invited sessions in their field.",
  },
];

export const priceFeeds = [
  { code: "PET", name: "PET resin" },
  { code: "HDPE", name: "HDPE" },
  { code: "PP", name: "Polypropylene" },
  { code: "Kraft", name: "Kraft paper" },
];

export const caseStudies = [
  { title: "Packaging Innovation", area: "AUTOMOBILES" },
  { title: "Kraft Maximisation", area: "CARTONS" },
  { title: "Enhanced Efficiency", area: "SUGAR" },
  { title: "Expert Recommendation", area: "BATHING BARS" },
  { title: "Project Management", area: "END-TO-END PACKAGING" },
  { title: "Vendor Selection & Qualification", area: "PET BOTTLE MOULD" },
  { title: "Boots-on-the-Ground Support in the Factory", area: "STICK PACK" },
  { title: "On-Site Support to Manage Peaks", area: "RESOURCING" },
  { title: "Design Optimisation & Print Support", area: "ARTWORKS" },
  { title: "Business Expansion", area: "LUG CAPS" },
];

export const popup = {
  title: "Are you in America or Europe?",
  body: "We offer priority services of: NPD, Design, Value Optimisation, PPWR, Sustainability, Auditing, Outsourcing specification writing, & Resourcing.",
  cta: "Leverage MONOFIX expertise now!",
  regions: [
    {
      id: "usa",
      label: "USA",
      detail: "Priority support for North American brands — NPD, resourcing and value optimisation.",
    },
    {
      id: "eu",
      label: "EU",
      detail: "PPWR, EPR and sustainable pack programmes for European launches.",
    },
  ],
};

export const heldForLater = {
  headline: "India’s Packaging & Design Transformation partner!",
  points: [
    "Packaging excellence.",
    "First time right quality.",
    "Expertise in local and global standards.",
    "Sustainability first.",
    "Embrace digital / AI led solutions for packaging.",
  ],
};
