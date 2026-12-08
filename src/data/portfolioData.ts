export interface ProjectItem {
  id: string;
  code: string;
  title: string;
  category: string;
  objective: string;
  toolsUsed: string;
  action: string;
  outcome: string;
  telemetryTag: string;
  diagramType: "pit" | "slope" | "blast";
  specs: { label: string; value: string }[];
}

export interface SkillCategory {
  id: string;
  title: string;
  shortLabel: string;
  description: string;
  accent: "amber" | "cyan" | "emerald" | "orange";
  note?: string;
  items: { name: string; tag: string }[];
}

export const HERO_PROFILE = {
  name: "Abdulhafiz Nesru",
  roleTitle: "Mining Engineering Student",
  headlineTag: "Abdulhafiz | Mining Engineering Student",
  bio: "I am a Mining Engineering student with a strong interest in mine design, rock mechanics, mineral resource evaluation, and sustainable mining practices. Through academic coursework, practical laboratory activities, and field experiences, I have developed foundational knowledge of mining operations, geological investigations, and geotechnical engineering. I have gained practical exposure to mining software and technical tools, including GEOVIA Surpac, as well as experience in understanding mineral deposits, mine planning, and rock engineering principles. I am passionate about applying engineering knowledge to real-world mining challenges, improving mine safety, enhancing operational efficiency, and promoting responsible resource extraction. This e-portfolio presents my academic progress, technical skills, practical experiences, and professional development throughout my Mining Engineering education.",
  quickTags: [
    { label: "Institution", value: "[University Name]" },
    { label: "Focus", value: "Mine Design & Rock Mechanics" },
    { label: "Availability", value: "[Month, Year]" },
    { label: "Target Track", value: "[internship / graduate engineer]" },
  ],
};

export const PROJECTS: ProjectItem[] = [
  {
    id: "open-pit-mine-design",
    code: "PRJ-01 // PIT OPTIMIZATION",
    title: "Open-Pit Mine Design & Production Scheduling",
    category: "Surface Mine Planning",
    objective:
      "Design an economically viable open-pit mine layout and 5-year extraction schedule for a [copper/gold/coal] deposit.",
    toolsUsed: "[e.g., GEOVIA Surpac, Whittle, AutoCAD]",
    action:
      "Analyzed drillhole data to build a 3D geological block model. Optimized pit shells based on slope stability angles, stripping ratios, and processing costs.",
    outcome:
      "Generated a complete pit design with haul roads and ramps that maximized Net Present Value (NPV) while maintaining safety compliance.",
    telemetryTag: "5-YR LOM SCHEDULE",
    diagramType: "pit",
    specs: [
      { label: "Commodity Target", value: "[copper/gold/coal]" },
      { label: "Schedule Horizon", value: "5-Year Extraction" },
      { label: "Primary Deliverable", value: "Pit Shells & Haul Ramps" },
      { label: "Optimization Goal", value: "Max NPV & Safety" },
    ],
  },
  {
    id: "slope-stability-rock-mass",
    code: "PRJ-02 // GEOTECHNICAL",
    title: "Slope Stability & Rock Mass Classification Analysis",
    category: "Rock Mechanics & Ground Control",
    objective:
      "Evaluate rock mass quality and assess failure risks for an underground [stope / tunnel / pit wall].",
    toolsUsed: "[e.g., Rocscience Dips, Slide2, Lab Testing Equipment]",
    action:
      "Conducted core logging and uniaxial compressive strength (UCS) tests. Applied Rock Mass Rating (RMR) and Q-system classifications to model potential wedge and planar failures.",
    outcome:
      "Recommended a ground support strategy using rock bolts and shotcrete to achieve a Factor of Safety above [e.g., 1.5].",
    telemetryTag: "FoS > [e.g., 1.5]",
    diagramType: "slope",
    specs: [
      { label: "Excavation Domain", value: "[stope / tunnel / pit wall]" },
      { label: "Classification", value: "RMR & Q-System" },
      { label: "Failure Modes", value: "Wedge & Planar" },
      { label: "Target FoS", value: "Above [e.g., 1.5]" },
    ],
  },
  {
    id: "surface-blasting-fragmentation",
    code: "PRJ-03 // DRILL & BLAST",
    title: "Surface Blasting Pattern & Fragmentation Design",
    category: "Explosives & Fragmentation",
    objective:
      "Minimize flyrock and ground vibration while achieving optimal rock fragmentation for downstream crushing.",
    toolsUsed: "[e.g., JKSimBlast, Excel]",
    action:
      "Calculated burden, spacing, stemming, and powder factors based on local rock density and explosive properties.",
    outcome:
      "Designed a staggered blast pattern and delay sequence projected to reduce oversize boulders by [X%] and keep peak particle velocity within regulatory limits.",
    telemetryTag: "BOULDER REDUCTION [X%]",
    diagramType: "blast",
    specs: [
      { label: "Pattern Geometry", value: "Staggered Grid" },
      { label: "Key Parameters", value: "Burden, Spacing, Stemming" },
      { label: "Oversize Reduction", value: "[X%]" },
      { label: "Vibration Control", value: "PPV Compliant" },
    ],
  },
];

export const FIELD_EXPERIENCE = {
  company: "", //"[Company or Mine Site Name]",
  role: "[Mining Engineering Intern / Student Trainee]",
  dates: "[Dates]",
  summary:
    "Assisted the mine planning and drill-and-blast teams with daily shift inspections, grade control sampling, and reconciliation surveys. Collaborated with senior engineers to track equipment cycle times and update weekly production reports.",
  shiftPillars: [
    {
      code: "OPS-01",
      title: "Daily Shift Inspections",
      detail:
        "Supported mine planning & drill-and-blast crews during active bench and heading inspections.",
    },
    {
      code: "OPS-02",
      title: "Grade Control & Reconciliation",
      detail:
        "Executed grade control sampling protocols and ore/waste reconciliation surveys against block models.",
    },
    {
      code: "OPS-03",
      title: "Haulage Cycle & Reporting",
      detail:
        "Tracked excavator-truck cycle times with senior engineers to compile weekly production KPIs.",
    },
  ],
};

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: "mining-cad",
    title: "Mining & CAD Software",
    shortLabel: "Mining & CAD",
    description: "Mine planning, 3D block modeling, geotechnical & ventilation simulation.",
    accent: "amber",
    note: "Keep only the tools applicable to your coursework & training",
    items: [
      { name: "AutoCAD", tag: "2D/3D Drafting" },
      { name: "GEOVIA Surpac", tag: "Geological Modeling" },
      { name: "Datamine", tag: "Mine Planning" },
      { name: "Vulcan", tag: "3D Mine Design" },
      { name: "Deswik", tag: "Scheduling" },
      { name: "Whittle", tag: "Pit Optimization" },
      { name: "Rocscience (Slide2, Dips)", tag: "Geotech / Slope" },
      { name: "Ventsim", tag: "Ventilation" },
    ],
  },
  {
    id: "core-engineering",
    title: "Core Engineering Skills",
    shortLabel: "Core Engineering",
    description: "Fundamental surface & underground mining engineering workflows.",
    accent: "cyan",
    items: [
      { name: "3D Geological Modeling", tag: "Resource Estimation" },
      { name: "Pit Optimization", tag: "NPV & Shell Design" },
      { name: "Drill & Blast Design", tag: "Fragmentation & PPV" },
      { name: "Rock Mass Classification (RMR/Q-System)", tag: "Ground Control" },
      { name: "Mine Ventilation", tag: "Airflow & Networks" },
      { name: "Grade Control", tag: "Ore Reconciliation" },
    ],
  },
  {
    id: "data-programming",
    title: "Data & Programming",
    shortLabel: "Data & Code",
    description: "Numerical modeling, automation scripts, and geospatial analysis.",
    accent: "emerald",
    items: [
      { name: "Microsoft Excel (Advanced/VBA)", tag: "Engineering Models" },
      { name: "Python", tag: "Data & Automation" },
      { name: "MATLAB", tag: "Numerical Analysis" },
      { name: "GIS (ArcGIS/QGIS)", tag: "Spatial Mapping" },
    ],
  },
  {
    id: "safety-standards",
    title: "Safety & Standards",
    shortLabel: "Safety & Compliance",
    description: "Operational risk mitigation, regulatory compliance, and site rehabilitation.",
    accent: "orange",
    items: [
      { name: "Risk Assessment (JSA/HAZOP)", tag: "Hazard Control" },
      { name: "Mine Health & Safety Regulations", tag: "Compliance" },
      { name: "Environmental Reclamation Basics", tag: "Sustainability" },
    ],
  },
];

export const CONTACT_INFO = {
  heading: "Let’s Connect",
  message:
    "I am actively looking for [2027 Graduate Mining Engineer roles / Summer Internships] in surface or underground operations. Feel free to reach out to discuss my projects or request full technical reports.",
  email: "abdulhafiznesru71@gmail.com",
  linkedin: "[linkedin.com]",
  phone: "+251 911419951",
  location: "[City, Country]",
  locationNote: "Open to relocation / FIFO",
};
