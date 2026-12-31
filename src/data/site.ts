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
  subline: "Statistics & Data Science, UCLA '27",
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
    "I'm a software engineer who works on data infrastructure. At AWS I built the pipelines and caching behind an internal analytics platform, and right now I'm building Durango, an open-source data platform. Most of my work is the part underneath: getting messy data into a shape people and software can actually use, and getting it to them fast.",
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
   * Three at most, written the way you'd tell someone: what was wrong, what I built,
   * what changed. The résumé has the compressed version; its numbers are the source
   * of truth for these.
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
      "Some questions on our analytics platform took 58 seconds to answer, stuck waiting on Redshift connections. Much of that data barely changes, so I designed a DynamoDB read-through cache to sit in front of it. The same queries now come back in 108 milliseconds, 540x faster, on a platform with 5,000+ users.",
      "The org's operating knowledge lived in 3,000+ Tableau workbooks that only a person could read. I built the ETL pipelines that turned them, plus 10+ supply-chain sources, into a knowledge base an AI agent can answer from. The share of data it could reach went from 36% to 95%.",
      "Then I worked on the agent itself. Planners can describe a dashboard and get a live one in 3 minutes, instead of waiting 4 days on a build cycle. I also built its specialized tools and an evaluation framework that shows what to fix next, which took accuracy from 54% to 88.1% on a 263-question benchmark.",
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
      "Nobody wants to clean a file before asking it a question. I built the ingestion pipeline that works out the schema for you, from raw files up to 300 MB and across 80 different schemas. It sits between the interface and an AI agent that writes and runs the analysis, which reached 65% execution accuracy on the BIRD benchmark, 8 points above GPT-4o.",
      "The agent used to fail 18% of the time. To find out why, I designed an event-sourced PostgreSQL model that records every conversation and failure, which showed where the agent was burning through its context. Redesigning that part brought failures down to 5%.",
      "It all runs on a serverless backend I built with AWS CDK and container-image Lambda. It goes from zero to 100+ concurrent sessions, and costs nothing in compute when no one is using it.",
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
      "Capacity reports took six hours to put together. I built the pipeline that loads 500M telemetry events a day into Redshift and models them incrementally in dbt, so the same reporting takes 30 minutes and feeds five executive dashboards.",
      "Government cloud data centers were planning around power numbers padded with buffers on top of buffers. My XGBoost forecast cut the error from 6.3% to 1.9%, which was tight enough to unlock 21% more capacity and save $400K in racks nobody had to buy.",
      "I also replaced a hand-checked spreadsheet with an Airflow service that watches global S3 Glacier demand. It catches about 14 anomalies a month, before they turn into capacity misses.",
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
      "Acer's legal team had 30+ years of records scattered across separate systems. I brought them into one PostgreSQL model that feeds automated Tableau reports, so a report that took two hours to prepare takes 15 minutes.",
      "I also built a Python ingestion service and REST API on top of it, which replaced a manual reporting process that took three people.",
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
