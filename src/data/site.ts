/**
 * Single source of truth for everything that isn't a case study.
 *
 * Populated from Felipe_Duenas_Resume.pdf (read 2026-08-14). Case studies live as
 * MDX in src/content/work/ — edit those separately.
 */

export const site = {
  name: "Felipe Duenas",
  initials: "FD",
  role: "Software Engineer · Data Engineering and Applied AI",
  positioning: "Software that enlivens data for intelligent decisions",
  /** One quiet line under the intro — the facts people scan for first. */
  subline: "Statistics & Data Science, UCLA '27",
  location: "SF Bay Area | Los Angeles",
  email: "duenasfd@gmail.com",
  resumePath: "/resume.pdf",

  /**
   * Hero photo: square, already cropped, web-sized.
   *
   * Derived from portrait.jpeg, a 12-megapixel camera file whose EXIF orientation
   * flag is 6 (rotate 90°). Baking the rotation and the crop into a separate file
   * keeps the orientation out of the browser's hands and the payload under 80 kB.
   *
   * The whiteboard behind him is blurred in this file, deliberately: it has a legible
   * architecture diagram on it. The blur is baked into the pixels rather than applied
   * in CSS, because a CSS filter still ships the readable original.
   *
   * Regenerate after replacing the photo:
   *
   *   uv run --with pillow python scripts/portrait.py
   */
  portraitPath: "/portrait-crop.jpg",

  currently:
    "At AWS I build the pipelines behind a capacity-planning platform for data centers, and the AI assistant that answers questions from them.",

  intro: [
    "I'm a software engineer who works on data. At AWS I build the pipelines behind a capacity-planning platform for data centers, and the AI assistant that answers questions from them. Most of my work is the part underneath: getting messy data into a shape software can actually use, which turns out to be what makes the AI on top of it correct rather than merely fluent.",
  ],

  links: [
    { label: "GitHub", href: "https://github.com/fxliped", icon: "github" },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/felipe-duenas-b22974243",
      icon: "linkedin",
    },
    { label: "Email", href: "mailto:duenasfd@gmail.com", icon: "mail" },
  ],
} as const;

/**
 * Hero stat tiles. `value` counts up on scroll; `display` renders verbatim for
 * figures a counter can't animate (ranges, before/after).
 */
export interface Stat {
  value?: number;
  display?: string;
  prefix?: string;
  suffix?: string;
  label: string;
  hint: string;
}

export const stats: Stat[] = [
  {
    value: 3000,
    suffix: "+",
    label: "Tableau workbooks pipelined",
    hint: "into an AI-ready knowledge base",
  },
  {
    value: 85,
    suffix: "%",
    label: "More queryable data",
    hint: "for an internal agentic-AI platform",
  },
  {
    display: "4d → 3min",
    label: "Dashboard build time",
    hint: "generated from a prompt",
  },
  {
    value: 400,
    prefix: "$",
    suffix: "K",
    label: "Rack spend avoided",
    hint: "across 33 availability zones",
  },
];

export interface Role {
  company: string;
  team: string;
  title: string;
  period: string;
  /** Short form for the logo strip, e.g. "2026 —". */
  years: string;
  location: string;
  current: boolean;
  /**
   * Two per role, deliberately. The full account of each project is its case
   * study — a four-bullet wall here just reprints the résumé.
   */
  bullets: string[];
  /** Kept for reference; the timeline stopped rendering these to cut noise. */
  stack: string[];
  /**
   * Whether to flatten the logo to one ink colour. True suits a wordmark. Set
   * false for anything with fine internal detail — UCLA's seal flattens to a solid
   * dot at 28px, and its blue reads cleanly against both themes as-is.
   */
  logoMono?: boolean;
  /**
   * Optional logo dropped into public/logos/ (SVG preferred, or 2x PNG).
   * Falls back to the company name set in the display serif, which looks
   * deliberate rather than broken — so the strip works before you add any.
   */
  logo?: string;
}

export const experience: Role[] = [
  {
    company: "Amazon Web Services",
    logo: "/logos/aws.png",
    team: "Data Platform",
    years: "2026 —",
    title: "Software Engineer Intern",
    period: "June 2026 — Present",
    location: "Seattle, WA",
    current: true,
    bullets: [
      "The org's operational knowledge lived in 3,000+ Tableau dashboards that no software could read. I built the pipeline that turned them into something an AI agent can answer from for our internal supply chain automation platform (serving 5,000+ users). 85% more of the org's data became reachable, and the accuracy gain traced to the data, not the prompt.",
      "Then the other direction: tooling that builds a dashboard from a prompt, so a planner gets one in three minutes as a self-serve request instead of waiting four days on a BI engineer's build cycle. The page is constructed in code rather than typed by the model, which took output cost from 10k tokens to a few hundred and means every cell traces to a real row.",
    ],
    stack: [
      "Python",
      "Step Functions",
      "Lambda",
      "Tableau",
      "Redshift",
      "Strands Agents",
      "Bedrock",
    ],
  },
  {
    company: "UCLA Trustworthy AI Lab",
    logo: "/logos/ucla.png",
    logoMono: false,
    team: "Agentic Data Science",
    years: "2026",
    title: "Backend & Data Engineer Intern",
    period: "Jan 2026 — May 2026",
    location: "Los Angeles, CA",
    current: false,
    bullets: [
      "Built the tool-calling layer for the Lab's agentic data science platform, which turns a plain-language ask and a raw file into runnable Python, charts, and an exportable table. Achieved a 65% execution accuracy on BIRD, 8 points above GPT-4o.",
      "The agent worked due to the data architecture upstream, with an ingestion pipeline that infers schema and column types from any CSV, JSON, or Parquet, and a Postgres event log recording every response and failure. Querying that log and acting on the findings is what cut the failure rate from 18% to 5%.",
    ],
    stack: [
      "Python",
      "PostgreSQL",
      "Supabase",
      "AWS Lambda",
      "API Gateway",
      "AWS CDK",
      "Docker",
      "pandas",
      "Amazon S3",
    ],
  },
  {
    company: "Amazon Web Services",
    team: "",
    years: "2025",
    title: "Business Intelligence Engineer Intern",
    period: "Jun 2025 — Sep 2025",
    location: "Arlington, VA",
    current: false,
    bullets: [
      "Planners at government sites were coordinating builds around power numbers padded by buffers on top of buffers. An XGBoost forecast, blended with a Random Forest and fed peak events as their own signal, cut error from a 6.3% baseline to 1.9% MAPE: tight enough to recalculate the planned values and release 21% more usable capacity inside the same power envelope. This led to roughly $400K of rack spend avoided across 33 AZs.",
      "Underneath it, the data work: Glue loading 500M+ daily telemetry events into Redshift, dbt modeling them into incremental marts, one capacity-planning layer in place of the seven sources my team was reading by hand, and a Bedrock text-to-SQL interface over it. Weekly reporting went from six hours to thirty minutes.",
    ],
    stack: [
      "Python",
      "XGBoost",
      "AWS Glue",
      "dbt",
      "Redshift",
      "Airflow",
      "Bedrock",
      "Tableau",
      "scikit-learn",
      "SQL",
    ],
  },
  {
    company: "Acer",
    logo: "/logos/acer.png",
    team: "",
    years: "2024",
    title: "Data Analyst Intern",
    period: "Jun 2024 — Sep 2024",
    location: "San Jose, CA",
    current: false,
    bullets: [
      "30+ years of records were scattered across siloed systems, so I created a single data model in PostgreSQL that helped increase data accessibility by 125% for Acer's legal team.",
      "I helped cut report preparation time for General Counsel by creating automated Tableau dashboards, and I elevated licensing discrepencies through analyzing trends from merger and financial docs.",
    ],
    stack: ["SQL", "Tableau", "Oracle DB", "Excel", "Microsoft Office"],
  },
];

/**
 * Logo for an organisation name, for the case-study panels.
 *
 * Derived from `experience` rather than duplicated, so a logo added to the timeline
 * shows up on the work panels too and the two can't disagree. Case studies name
 * their org as a plain string, which is the only join key available.
 */
export function orgLogo(
  org: string,
): { src: string; mono: boolean } | undefined {
  const role = experience.find((r) => r.company === org && r.logo);
  return role?.logo
    ? { src: role.logo, mono: role.logoMono !== false }
    : undefined;
}

/**
 * Deliberately short. This was five groups and 35 entries, which reads as a
 * keyword list — the point is what I reach for first, not everything I've touched.
 */
export const skills = [
  {
    group: "Languages",
    items: ["Python", "SQL", "Java", "R", "Bash"],
  },
  {
    group: "Cloud",
    items: ["AWS", "GCP", "Redshift", "Snowflake", "S3", "Lambda", "Bedrock"],
  },
  {
    group: "Data platform",
    items: ["Airflow", "dbt", "Spark", "Docker", "Terraform", "CDK"],
  },
  {
    group: "Applied AI",
    items: [
      "Claude",
      "Strands Agents",
      "MCP",
      "RAG",
      "Retrieval evaluation",
      "Vector databases",
    ],
  },
  {
    group: "Modeling",
    items: [
      "scikit-learn",
      "PyTorch",
      "Forecasting",
      "Anomaly detection",
      "NLP",
    ],
  },
] as const;

/**
 * Lab — things built outside work. Kept short on purpose: three, one line each,
 * no invented metrics. Copy is drawn from each repo's README and file tree, so
 * it says what the code actually does. The `note` under the heading says these
 * are personal and course projects, which is why the bar is different from the
 * case studies above.
 *
 * `accent` cycles the local colour; `preview` is an optional image in public/lab/.
 */
export interface LabProject {
  title: string;
  /** One line. Punchy beats complete. */
  blurb: string;
  /** What it demonstrates — the three lanes I'm aiming at. */
  lane: string;
  tags: string[];
  repo: string;
  accent: "accent-blue" | "accent-orange" | "accent-purple";
  /** Key into components/pixel/LabFigure.astro — the panel's 8-bit figure. */
  figure: "data-pipe" | "agent-game" | "market-lstm";
}

export const lab: LabProject[] = [
  {
    title: "Event Demand — Bayesian Inference",
    blurb:
      "A real pipeline, end to end: streamed real-world event data into an S3 data lake, staged into Snowflake, and modeled in dbt. Derived signals and insights using Bayesian statistical methods and the R language, with the whole thing on an Airflow DAG.",
    lane: "Data eng · Data Science",
    tags: ["Airflow", "dbt", "Snowflake", "S3", "Docker", "R"],
    repo: "https://github.com/fxliped/event-demand-intelligence",
    accent: "accent-blue",
    figure: "data-pipe",
  },
  {
    title: "Autonomous Reasoning Agent",
    blurb:
      "Developed a multi-agent system programmed to perceive, reason, act, and observe. Implemented ideas such as social-chain-of-thought and self-correction, and developed a self-evolution system through RL. Deployed in online tournament to play social and conversational games, receiving a top 3 finish.",
    lane: "Data Science · Applied AI",
    tags: ["Python", "Bash", "Claude", "MCP", "Agent Harness"],
    repo: "https://github.com/fxliped/Autonomous-Reasoning-Agent",
    accent: "accent-orange",
    figure: "agent-game",
  },
  {
    title: "Asset Edge",
    blurb:
      "A financial research application to serve real-time stock information, news, and forecasted insights derived from an LSTM neural network I implemented. Architected a Generative AI assistant supported by a RAG system for SEC filings and news articles, FinBERT for sentiment analysis, and FastAPI behind a React front end.",
    lane: "Applied AI · full stack",
    tags: ["Python", "FastAPI", "React", "LangChain", "ChromaDB", "PyTorch"],
    repo: "https://github.com/fxliped/GenAI-Finance-Engine",
    accent: "accent-purple",
    figure: "market-lstm",
  },
];

export const education = [
  {
    school: "University of California, Los Angeles",
    degree: "B.S. Statistics & Data Science · Minor in Data Engineering",
    period: "Expected March 2027",
  },
] as const;
