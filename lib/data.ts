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
    value: "285 T/day",
    label: "PET plant capacity catalogued end to end, intake to bagging",
  },
} as const;

export type Capability = {
  value: string;
  label: string;
};

export const capabilities: Capability[] = [
  { value: "4", label: "Engineering projects, from CAD through to physical build" },
  { value: "8,000+", label: "Quality measurements analysed across 10 product grades" },
  { value: "50+", label: "Failure modes mapped in a predictive maintenance framework" },
  { value: "SF 1634", label: "Baseplate FEA safety factor, well past the required margin" },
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

export type ProjectImage = {
  src: string;
  alt: string;
  caption: string;
};

export type ProjectItem = {
  title: string;
  context: string;
  period: string;
  summary: string;
  bullets: string[];
  images: ProjectImage[];
  tags: string[];
};

export const projects: ProjectItem[] = [
  {
    title: "Autonomous Ball Collection Robot",
    context: "Monash Warman Design & Build Competition",
    period: "2026",
    summary:
      "A competition robot built to navigate a course, collect balls, and deposit them autonomously, from Arduino control logic through CAD design and physical assembly.",
    bullets: [
      "Programmed all Arduino-based motor control logic, including per-wheel speed calibration to keep the drivetrain moving straight.",
      "Modelled and manufactured the rack components for a dual rack-and-pinion ball collection mechanism, including the laser-cut plywood scoop panels.",
      "Ran full system integration, wiring and validating every electrical subsystem, motors, relays, and the Arduino control board, across the chassis.",
    ],
    images: [
      {
        src: "/projects/warman-robot-built.jpg",
        alt: "The completed Warman robot on a workbench, with orange rack-and-pinion collectors and a lift mechanism",
        caption: "The finished robot, built and wired end to end",
      },
      {
        src: "/projects/warman-phase1-start-zone.jpg",
        alt: "Isometric CAD view of the robot chassis in the start zone, facing the ball grid",
        caption: "Phase 1 — start zone CAD",
      },
      {
        src: "/projects/warman-phase6-end-zone.jpg",
        alt: "Side profile CAD view of the robot with its lift mechanism approaching the ball pile",
        caption: "Phase 6 — end zone approach CAD",
      },
      {
        src: "/projects/warman-right-scoop-drawing.jpg",
        alt: "Detailed engineering drawing of the right scoop bracket, dimensioned in millimetres with a Detail A callout",
        caption: "Detail drawing — right scoop bracket (steel, AS1100)",
      },
    ],
    tags: ["Arduino", "CAD", "Rack & Pinion", "Systems Integration"],
  },
  {
    title: "Captive Power Plant Operations Analysis",
    context: "Indo-Rama Synthetics Tbk · Engineering Internship",
    period: "Jan – Feb 2025",
    summary:
      "A plant-wide study of a coal-fired captive power plant, covering fuel handling through steam generation, turbines, and control systems, delivered as a 100+ page technical report with a predictive maintenance framework.",
    bullets: [
      "Mapped the coal handling and SCADA control system alongside 8+ other subsystems, from fuel intake to turbine output.",
      "Condition-monitored 10+ critical mechanical systems, bearings, turbines, lubrication, and cooling, using vibration analysis, thermography, and oil diagnostics.",
      "Built a predictive maintenance framework from reliability engineering principles, identifying 50+ failure modes and downtime-reducing strategies.",
    ],
    images: [
      {
        src: "/projects/cpp-scada-control.jpg",
        alt: "SCADA control system screen showing the coal handling and plant process overview",
        caption: "Coal handling SCADA / control system",
      },
      {
        src: "/projects/cpp-equipment-layout.jpg",
        alt: "Mechanical equipment layout drawing of the power plant showing turbines, boilers, and auxiliary systems",
        caption: "Plant mechanical equipment layout",
      },
      {
        src: "/projects/cpp-electrical-sld.jpg",
        alt: "Electrical single line diagram for the captive power plant",
        caption: "Electrical single line diagram",
      },
    ],
    tags: ["Condition Monitoring", "Reliability Engineering", "SCADA", "Technical Reporting"],
  },
  {
    title: "PET Manufacturing Plant Study",
    context: "Indo-Rama Synthetics Tbk · Engineering Internship",
    period: "Jun – Jul 2026",
    summary:
      "An end-to-end equipment and quality audit of a 285 T/day continuous PET manufacturing plant, from raw material intake through to finished product bagging.",
    bullets: [
      "Catalogued design conditions, materials, and operating parameters for 25+ vessels and rotating equipment items across the plant.",
      "Analysed 18 months of production quality data, 8,000+ measurements across 10 product grades, to flag chip crystallinity and doublet trends running above target.",
      "Ran mass balance and heat transfer calculations on live plant data to quantify recovery rates, reactor residence times, and treatment efficiency.",
    ],
    images: [
      {
        src: "/projects/pet-quality-dashboard.jpg",
        alt: "Quality dashboard showing eight charts of PET chip production metrics over a production campaign",
        caption: "Production quality dashboard, tracked across 8 metrics",
      },
      {
        src: "/projects/pet-ufpp-reactor.jpg",
        alt: "Photo of an Under-Finisher Pre-Polymerisation reactor vessel on the plant floor",
        caption: "UFPP reactor",
      },
      {
        src: "/projects/pet-finisher-reactor.jpg",
        alt: "Photo of the finisher reactor vessel in the PET production line",
        caption: "Finisher reactor",
      },
      {
        src: "/projects/pet-esterification-hx.jpg",
        alt: "Photo of the esterification stage heat exchanger",
        caption: "Esterification heat exchanger",
      },
    ],
    tags: ["Process Engineering", "Quality Data Analysis", "Mass & Heat Balance"],
  },
  {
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
    images: [
      {
        src: "/projects/shredder-final-cad.jpg",
        alt: "Preliminary CAD render of the hand-cranked plastic shredder design",
        caption: "Preliminary hand-crank shredder CAD",
      },
      {
        src: "/projects/shredder-exploded-annotated.jpg",
        alt: "Hand-annotated exploded CAD view of the shredder blades, gears, bearings, and hand crank",
        caption: "Exploded assembly, blades / gears / bearings",
      },
      {
        src: "/projects/shredder-sieve-cad.jpg",
        alt: "CAD views of the shredder sieve and grater component that filters shredded plastic",
        caption: "Sieve / grater CAD",
      },
      {
        src: "/projects/shredder-fea-baseplate.jpg",
        alt: "Finite element analysis contour plots of the baseplate showing von Mises stress and displacement",
        caption: "Baseplate FEA, stress & displacement",
      },
    ],
    tags: ["Machine Design", "FEA", "SolidWorks", "Cost Analysis"],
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
  { href: "#projects", label: "Projects" },
  { href: "#experience", label: "Experience" },
  { href: "#skills", label: "Skills" },
  { href: "#about", label: "About" },
  { href: "#contact", label: "Contact" },
] as const;
