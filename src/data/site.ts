/**
 * Single source of truth for everything that isn't a case study.
 *
 * Populated from Felipe_Duenas_Resume.pdf (read 2026-12-31). Case studies live as
 * MDX in src/content/work/ — edit those separately.
 */

export const site = {
  name: "Felipe Duenas",
  initials: "FD",
  role: "Software Engineer · Data Infrastructure & Platforms",
  positioning: "I build the infrastructure that makes data usable",
  /** One quiet line under the intro — the facts people scan for first. */
  subline: "UCLA, graduating March 2027 · Open to new grad roles",
  location: "SF Bay Area",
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
    "Previously at AWS, building pipelines and backend systems for data center planning. Now building Durango, an open-source data platform.",

  intro: [
    "I'm a software engineer focused on data infrastructure: ingestion pipelines, storage, caching, and the backend services around them. At AWS I cut query latency on an internal analytics platform from 58 seconds to 108 milliseconds, and built the pipelines that made 3,000+ dashboards readable by software. Now I'm building Durango, an open-source data platform.",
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

export interface Role {
  company: string;
  team: string;
  title: string;
  period: string;
  location: string;
  current: boolean;
  /**
   * One line each, three at most. The full account of each project is its case
   * study, and a paragraph here just repeats it.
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
   * Shown on the case-study panels; the timeline is text only.
   */
  logo?: string;
}

export const experience: Role[] = [
  {
    company: "Amazon Web Services",
    logo: "/logos/aws.png",
    team: "Data Platform",
    title: "Software Engineer Intern",
    period: "Jun 2026 — Sep 2026",
    location: "Seattle, WA",
    current: false,
    bullets: [
      "Cut query latency 540x, from 58 s to 108 ms, for a platform with 5,000+ users by designing a DynamoDB read-through cache that removed Redshift connection-pool stalls.",
      "Built the ETL pipelines that turned 3,000+ Tableau workbooks and 10+ supply-chain sources into one knowledge base, taking a planning agent's data coverage from 36% to 95%.",
      "Raised that agent's accuracy from 54% to 88.1% on a 263-question benchmark, and built the system that generates a live dashboard in 3 minutes instead of 4 days.",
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
    title: "Software Engineer Intern",
    period: "Jan 2026 — May 2026",
    location: "Los Angeles, CA",
    current: false,
    bullets: [
      "Built an ingestion pipeline that infers schema and types from raw files up to 300 MB, across 80 schemas with no manual preprocessing.",
      "Ran the agent backend on container-image Lambda with AWS CDK, scaling from zero to 100+ concurrent sessions with no idle compute cost.",
      "Designed an event-sourced PostgreSQL model of every conversation and failure, then used it to cut the agent's failure rate from 18% to 5%.",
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
    title: "Business Intelligence Engineer Intern",
    period: "Jun 2025 — Sep 2025",
    location: "Arlington, VA",
    current: false,
    bullets: [
      "Built the ELT pipeline loading 500M daily telemetry events into Redshift through incremental dbt marts, cutting capacity reporting from 6 hours to 30 minutes.",
      "Forecast data center power to 1.9% MAPE against a 6.3% baseline, releasing 21% more capacity and avoiding $400K in rack spend.",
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
    title: "Data Analyst Intern",
    period: "Jun 2024 — Sep 2024",
    location: "San Jose, CA",
    current: false,
    bullets: [
      "Unified 30+ years of siloed legal data into one PostgreSQL model, cutting report preparation from 2 hours to 15 minutes.",
      "Replaced a 3-person manual reporting process with a Python ingestion service and REST API.",
    ],
    stack: ["Python", "PostgreSQL", "SQL", "Tableau"],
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

/** Kept in step with the résumé's Skills section, infrastructure first. */
export const skills = [
  {
    group: "Languages",
    items: ["Python", "SQL", "Java", "TypeScript", "R"],
  },
  {
    group: "Data",
    items: [
      "Spark",
      "Kafka",
      "Iceberg",
      "Airflow",
      "dbt",
      "PostgreSQL",
      "Redshift",
      "DynamoDB",
      "Redis",
      "Snowflake",
    ],
  },
  {
    group: "Cloud & infra",
    items: ["AWS", "GCP", "Terraform", "Docker", "Kubernetes", "CI/CD", "React"],
  },
  {
    group: "AI & ML",
    items: ["LLM agents", "MCP", "RAG", "LLM evaluation", "PyTorch", "scikit-learn"],
  },
] as const;

/**
 * Smaller projects, one card each. The two main ones, Durango and the keystroke
 * decoder, are case studies in src/content/work/ with `kind: "project"`.
 */
export interface LabProject {
  title: string;
  blurb: string;
  lane: string;
  tags: string[];
  repo: string;
  accent: "accent-blue" | "accent-orange" | "accent-purple";
  /** Key into components/pixel/LabFigure.astro — the panel's 8-bit figure. */
  figure: "data-pipe" | "agent-game";
}

export const lab: LabProject[] = [
  {
    title: "Event Demand Pipeline",
    blurb:
      "An end-to-end batch pipeline: event data lands in an S3 data lake, stages into Snowflake, and is modeled in dbt, all on an Airflow DAG. Bayesian models in R turn it into demand signals.",
    lane: "Data engineering",
    tags: ["Airflow", "dbt", "Snowflake", "S3", "Docker", "R"],
    repo: "https://github.com/fxliped/event-demand-intelligence",
    accent: "accent-blue",
    figure: "data-pipe",
  },
  {
    title: "Autonomous Reasoning Agent",
    blurb:
      "A multi-agent system that perceives, reasons, acts, and corrects itself. It played social and conversational games in an online tournament and finished in the top 3.",
    lane: "Applied AI",
    tags: ["Python", "Bash", "Claude", "MCP"],
    repo: "https://github.com/fxliped/Autonomous-Reasoning-Agent",
    accent: "accent-orange",
    figure: "agent-game",
  },
];

export const education = [
  {
    school: "University of California, Los Angeles",
    degree: "B.S. Statistics & Data Science · Minor in Data Engineering",
    period: "Expected March 2027",
  },
] as const;
