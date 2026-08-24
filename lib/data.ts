// Placeholder until the site has a real domain — update after the first Vercel deploy
// (Vercel assigns one automatically, e.g. https://your-project.vercel.app) and before
// treating canonical URLs / Open Graph tags as final.
export const siteUrl = "https://abhinav-jain-portfolio.vercel.app";

export const profile = {
  name: "Abhinav Jain",
  role: "Mechanical Engineering Undergraduate",
  university: "Monash University",
  location: "Clayton, VIC, Australia",
  email: "abhinavjain1307@gmail.com",
  phone: "+61 404 650 804",
  linkedin: "https://linkedin.com/in/abhinav-jain-4a5458336",
  linkedinLabel: "linkedin.com/in/abhinav-jain-4a5458336",
  resumeHref: "/Abhinav-Jain-Resume.pdf",
  heroTagline:
    "I take mechanical systems from concept through CAD, analysis, and physical validation.",
  summary:
    "Fourth-year Mechanical Engineering student at Monash University with industry experience across PET manufacturing, polyester production, and power generation operations. My interest sits in product development and mechanical design specifically, where CAD, engineering analysis, and hands-on prototyping meet.",
  heroStat: {

  },
} as const;

export type Capability = {
  value: string;
  label: string;
};

export const capabilities: Capability[] = [
  { value: "8,000+", label: "Quality measurements analysed across 10 product grades" },
  { value: "500+", label: "Hours spent in CAD" },
  { value: "400+", label: "Machining hours on 3D printers and CNC mills" },
  { value: "50+", label: "Failure modes mapped in a predictive maintenance framework" },
  { value: "30+", label: "Parts designed, modelled, and manufactured" },
  { value: "20+", label: "FEA and CFD simulation runs" },
  { value: "5+", label: "Engineering projects — CAD concept through to physical, tested hardware" },
  { value: "2", label: "Industrial internships completed" },
  { value: "1", label: "Ongoing Research Project" },
];

export type ExperienceItem = {
  company: string;
  division: string;
  role: string;
  period: string;
  location: string;
  bullets: string[];
};

export const experience: ExperienceItem[] = [
  {
    company: "Indo-Rama Synthetics Tbk",
    division: "PET Manufacturing Division",
    role: "Engineering Intern",
    period: "Jun – Jul 2026",
    location: "Indonesia",
    bullets: [
      "Catalogued mechanical equipment across a 285 T/day continuous PET manufacturing plant, recording design conditions, materials, and operating parameters for 25+ vessels and rotating equipment items from raw material intake through to finished product bagging.",
      "Analysed 18 months of production quality data (8,000+ measurements) across 10 product grades, finding that chip crystallinity, oblong, and doublet consistently ran above target range across all production campaigns.",
      "Performed mass balance and heat transfer calculations on live plant data, quantifying raw material recovery rates, reactor residence times, and wastewater treatment efficiency across multiple process units.",
    ],
  },
  {
    company: "Indo-Rama Synthetics Tbk",
    division: "Captive Power Plant",
    role: "Engineering Intern",
    period: "Jan – Feb 2025",
    location: "Indonesia",
    bullets: [
      "Analysed operations of a coal power plant, covering fuel handling, steam generation, turbines, control systems, and 8+ other complex subsystems.",
      "Produced a 100+ page technical report integrating process analysis, equipment specifications, safety systems, and maintenance recommendations.",
      "Conducted condition monitoring analysis of 10+ critical mechanical systems, including bearings, turbines, lubrication, and cooling, using vibration analysis, thermography, and oil diagnostics.",
      "Built a predictive maintenance framework from applied reliability engineering principles, identifying 50+ failure modes and developing strategies that minimise unplanned downtime.",
    ],
  },
  {
    company: "SDJ Foundation Global",
    division: "Communications",
    role: "Director of Communications",
    period: "Aug 2024 – Present",
    location: "Remote",
    bullets: [
      "Manage digital presence across the website, blogs, and social media.",
      "Developed branding and outreach strategies that improved visibility.",
      "Coordinated with leadership and volunteers to deliver consistent communications.",
    ],
  },
  {
    company: "Indo-Rama Synthetics Tbk",
    division: "Polyester Division",
    role: "Engineering Intern",
    period: "Aug – Dec 2023",
    location: "Indonesia",
    bullets: [
      "Analysed POY bobbins, experimenting with draw ratio and processing temperature to evaluate effects on fibre properties.",
      "Assessed fibre strength and dyeing performance by measuring linear density, tenacity, breaking load, temperature, reflectance, and crystallinity.",
      "Identified optimal manufacturing conditions that improved yarn tenacity and dye uptake, feeding insights back to the development team.",
      "Delivered a cost-reduction initiative that lowered heater temperature requirements by 10–15°C while improving product quality consistency.",
    ],
  },
];

// Gallery images are NOT stored here. Each project's photos live in
// `public/projects/<slug>/` and are loaded at build time by `lib/project-images.ts` — drop a
// new file in that folder and it shows up with no code changes. See `public/projects/README.md`.
export type ProjectItem = {
  slug: string;
  title: string;
  context: string;
  period: string;
  summary: string;
  bullets: string[];
  tags: string[];
  /** Exact skill names (must match a `skills` entry in `skillGroups` below) genuinely used on
   *  this project, for the skill ↔ project explorer. Only include a skill here when the
   *  project's own bullets/report clearly evidence it — leave it out rather than guess. */
  skills: string[];
};

export const projects: ProjectItem[] = [
  {
    slug: "ball-collection-robot",
    title: "Autonomous Ball Collection Robot",
    context: "Monash Warman Design & Build Competition",
    period: "2026",
    summary:
      "A competition robot built to navigate a course, collect balls, and deposit them autonomously, from Arduino control logic through CAD design and physical assembly.",
    bullets: [
      "Programmed all Arduino-based motor control logic, including per-wheel speed calibration to ensure straight-line movement.",
      "Modelled and manufactured the rack components for a dual rack-and-pinion ball collection mechanism, including the laser-cut plywood scoop panels.",
      "Full system integration by connecting and validating all electrical subsystems, including motors, relays, and wiring across the chassis.",
    ],
    tags: ["Arduino", "CAD", "Rack & Pinion", "Systems Integration"],
    skills: ["Arduino IDE"],
  },
  {
    slug: "captive-power-plant",
    title: "Captive Power Plant Operations Analysis",
    context: "Indo-Rama Synthetics Tbk · Engineering Internship",
    period: "Jan – Feb 2025",
    summary:
      "A plant-wide study of a coal-fired captive power plant, covering fuel handling through steam generation, turbines, and control systems, delivered as a 100+ page technical report with a predictive maintenance framework.",
    bullets: [
      "Analysed operations of a coal power plant, covering fuel handling, steam generation, turbines, control systems, and 8+ other complex subsystems.",
      "Produced a 100+ page technical report integrating process analysis, equipment specifications, safety systems, and maintenance recommendations.",
      "Conducted condition monitoring analysis of 10+ critical mechanical systems, including bearings, turbines, lubrication, and cooling, using vibration analysis, thermography, and oil diagnostics.",
      "Analysed equipment health indicators and monitoring methodologies, and recommended 15+ targeted strategies to track equipment data, enhance reliability, extend lifespan, and improve efficiency and safety.",
      "Created a predictive maintenance framework using applied reliability engineering principles to identify 50+ failure modes and develop predictive maintenance strategies for critical plant assets, and minimizing unplanned downtime.",
    ],
    tags: ["Condition Monitoring", "Reliability Engineering", "Control Systems", "Technical Reporting"],
    skills: ["Engineering Documentation"],
  },
  {
    slug: "pet-manufacturing-plant",
    title: "PET Manufacturing Plant Study",
    context: "Indo-Rama Synthetics Tbk · Engineering Internship",
    period: "Jun – Jul 2026",
    summary:
      "An end-to-end equipment and quality audit of a 285 T/day continuous PET manufacturing plant, from raw material intake through to finished product bagging.",
    bullets: [
      "Catalogued mechanical equipment across a 285 T/day continuous PET manufacturing plant, recording design conditions, materials, and operating parameters for 25+ vessels and rotating equipment items from raw material intake through to finished product bagging.",
      "Analysed 18 months of production quality data (8,000+ measurements) across 10 product grades, finding that chip crystallinity, oblong and doublet consistently ran above the target range across all production campaigns.",
      "Performed mass balance and heat transfer calculations on live plant data, quantifying raw material recovery rates, reactor residence times, and wastewater treatment efficiency across multiple process units.",
    ],
    tags: ["Process Engineering", "Quality Data Analysis", "Mass & Heat Balance"],
    skills: ["Engineering Documentation"],
  },
  {
    slug: "plastic-bottle-shredder",
    title: "Plastic Bottle Shredder",
    context: "MEC3416 Machine Design · Team of 6",
    period: "2025",
    summary:
      "A group machine design project building a plastic bottle shredder for the recycling process, taken from a hand-crank concept through to a motor-driven final design, validated with FEA and costed against a $500 target.",
    bullets: [
      "Progressed the design from a preliminary hand-crank concept to a final 1 kW motor-driven shredder, reworking shaft, gear, and bearing selection to suit.",
      "Ran finite element analysis on the baseplate under full load to confirm stresses stayed well within the yield strength of the material.",
      "Delivered a full cost analysis for the redesign, landing at $397 per unit against the $500 target.",
    ],
    tags: ["Machine Design", "FEA", "SolidWorks", "Cost Analysis"],
    skills: ["SolidWorks", "Finite Element Analysis"],
  },
];

export type SkillGroup = {
  title: string;
  description: string;
  skills: string[];
};

export const skillGroups: SkillGroup[] = [
  {
    title: "Design & Analysis",
    description: "CAD modelling and simulation for real mechanical systems.",
    skills: ["SolidWorks", "AutoCAD", "Finite Element Analysis", "ANSYS", "Granta EduPack"],
  },
  {
    title: "Computation & Control",
    description: "Programming and control logic, from scripts to hardware.",
    skills: ["MATLAB", "Simulink", "Python", "Arduino IDE", "Visual Studio Code"],
  },
  {
    title: "Fabrication & Delivery",
    description: "Turning designs into physical parts.",
    skills: ["Ultimaker Cura", "Microsoft Office", "Canva", "GoDaddy"],
  },
  {
    title: "Professional Practice",
    description: "Working inside a team and writing it up clearly.",
    skills: ["Engineering Documentation", "Technical Collaboration", "Communication"],
  },
];

export type EducationItem = {
  institution: string;
  credential: string;
  period: string;
  detail: string;
};

export const education: EducationItem[] = [
  {
    institution: "Monash University",
    credential: "Bachelor of Engineering (Honours), Mechanical Engineering",
    period: "2023 – 2027",
    detail: "Current undergraduate degree, Melbourne, Australia.",
  },
  {
    institution: "Gandhi Memorial Intercontinental School",
    credential: "International Baccalaureate Diploma Programme (IBDP)",
    period: "2021 – 2023",
    detail: "Pre-university diploma, including a high school aerospace research programme.",
  },
];

export const navLinks = [
  { href: "/projects", label: "Projects" },
  { href: "/experience", label: "Experience" },
  { href: "/skills", label: "Skills" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
] as const;
