/**
 * Single source of truth for the resume. The /resume page (and the PDF printed
 * from it) and the resume popup both read from here, so they can't drift apart.
 * Public on the web: city only, no street address or phone number.
 */

export const contact = {
  name: "Avery Romain",
  location: "San Mateo, CA",
  email: "averyromain5@gmail.com",
  linkedin: "linkedin.com/in/avery-romain",
  github: "github.com/aromain222",
  site: "averyromain.com",
};

export const headline =
  "Amherst '27 student-athlete building AI tools for finance and football. Looking for 2027 solutions and deployment strategist roles.";

export type ResumeJob = {
  org: string;
  role: string;
  location: string;
  period: string;
  summary: string;
  bullets: string[];
};

export const jobs: ResumeJob[] = [
  {
    org: "Murj",
    role: "AI Solutions Architect (intern, now part-time)",
    location: "Remote",
    period: "June 2026 – Present",
    summary: "Making finance work less manual.",
    bullets: [
      "Designed and deployed automation pipelines and LLM agents across multiple departments, extracting and structuring data",
      "Automated AR reporting and the monthly rollover by extracting and structuring Sage 50 data into a scheduled Python job",
      "Built automated reporting dashboards for the executive team, turning raw data into decision-ready numbers",
      "Built a central financial hub that consolidates company-wide finances and forecasts into one investor-ready view",
    ],
  },
  {
    org: "Sankofa",
    role: "Co-Founder · Lead Engineer",
    location: "Remote",
    period: "May 2026 – Aug 2026",
    summary: "Investment research and portfolio monitoring.",
    bullets: [
      "Built a 19-agent platform for investment research and real-time portfolio monitoring",
      "Built analyst agents for news, sentiment, quant, and fundamentals, each producing a bullish or bearish signal with its reasoning",
      "Had 13 manager agents debate those signals into a single buy, sell, or hold verdict",
      "Built a monitoring loop that re-runs the debate when something material changes and sends a Slack alert, with the reason, only when a thesis flips",
    ],
  },
  {
    org: "CapitalBase",
    role: "Founder",
    location: "Remote",
    period: "Aug 2025 – May 2026",
    summary: "Financial research and modeling tools.",
    bullets: [
      "Built a multi-agent pipeline that turns SEC filings, earnings reports, and market data into structured analysis inputs",
      "Built valuation and diligence workflows into a production app, with auditable financial outputs",
      "Automated DCF, LBO, comps, and M&A models end to end with live news and sentiment, replacing hand-built Excel with reproducible models",
      "Cut modeling time from hours to minutes by running agent tasks in parallel and caching data fetches",
    ],
  },
  {
    org: "Caprae Capital",
    role: "Private Equity Intern",
    location: "Remote",
    period: "June 2025 – Aug 2025",
    summary: "Lower-middle-market M&A.",
    bullets: [
      "Researched 50+ founder-owned firms under $10M in revenue and built acquisition pipelines through market mapping",
      "Supported due diligence on $25M+ deals by preparing models and investment materials used in partner evaluations",
      "Analyzed 30+ comparable transactions to benchmark valuation multiples and refine sourcing strategy",
      "Screened 80+ acquisition targets on unit economics, cash-flow durability, and multiple expansion",
    ],
  },
  {
    org: "SoFi Sophomore Externship",
    role: "Fintech Extern",
    location: "San Francisco, CA",
    period: "June 2025",
    summary: "1st place, fintech product pitch.",
    bullets: [
      "Selected from under 5% of applicants for SoFi's externship focused on fintech product innovation",
      "Researched market size, trends, and Gen Z financial behavior to shape a gamified financial-literacy product",
      "Delivered the winning pitch to SoFi executives, earning 1st place for strategic insight and execution",
    ],
  },
];

export const resumeProjects: { title: string; bullets: string[] }[] = [
  {
    title: "TrenchVision · Football film-review prototype",
    bullets: [
      "Tracks linemen with on-device pose estimation on game film and live broadcasts (about 15 frames per second on a laptop) and flags possible offensive holding from hand placement, contact, and how a defender gets redirected",
      "Early research: the flags aren't reliable enough for real calls yet, and I'm building a human-reviewed dataset to measure accuracy",
    ],
  },
  {
    title: "Transfer Portal · Recruiting data tool",
    bullets: [
      "Built for college staffs: pulls player data together and ranks who fits a team's position needs",
      "Filters on measurables, usage, and fit, and keeps the shortlist in one place",
    ],
  },
  {
    title: "Stackwise · Personal finance tool",
    bullets: [
      "Eight questions return the checking, savings, credit, and investing accounts that fit a person, with the reason each one won",
    ],
  },
];

export const leadership: { org: string; location?: string; bullets: string[] }[] = [
  {
    org: "Street Code Academy",
    location: "East Palo Alto, CA",
    bullets: [
      "Mentored underserved students in coding, entrepreneurship, and digital skills",
      "Led workshops on software development fundamentals and business pitch creation",
    ],
  },
  {
    org: "Amherst Football · NCAA Student-Athlete",
    bullets: [
      "Defensive line; 20+ hours a week of training and film study alongside a full course load",
    ],
  },
  {
    org: "Amherst Black Business Club · Alumni Outreach",
    bullets: [
      "Led founder alumni outreach, building a mentorship pipeline connecting students with Black alumni",
    ],
  },
];

export const education = {
  school: "Amherst College",
  location: "Amherst, MA",
  degree: "B.A. Political Science and Black Studies · Expected May 2027",
};

export const skills: { label: string; items: string }[] = [
  { label: "Languages & frameworks", items: "Python · JavaScript · TypeScript · React · Next.js · Tailwind · SQL" },
  { label: "Tools", items: "Supabase · Git/GitHub · API integration · Figma · Excel (financial modeling)" },
  { label: "AI & automation", items: "LLM agents · Multi-agent systems · Workflow automation · Computer vision (pose estimation)" },
  { label: "Finance & client-facing", items: "Financial modeling · Valuation · Due diligence · Stakeholder discovery · Technical communication" },
];
