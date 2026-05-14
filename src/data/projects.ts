export type Project = {
  slug: string;
  index: string; // "01", "02", ...
  tag: string;   // "[ FINE-TUNING ]"
  title: string;
  oneLiner: string;
  summary: string;
  problem: string;
  approach: string[];
  outcomes: { metric: string; label: string }[];
  stack: string[];
  status: "in production" | "shipped" | "research";
  links?: { label: string; href: string }[];
};

export const projects: Project[] = [
  {
    slug: "qlora-rag-qwen",
    index: "01",
    tag: "[ FINE-TUNING ]",
    title: "Domain-Adaptive QLoRA Fine-Tune + RAG on Qwen 2.5",
    oneLiner:
      "Replaced generic LLM answers with brand-grounded ones — fully self-hosted, zero per-query API cost.",
    summary:
      "Scraped, structured, and labelled company data into supervised Q&A pairs; QLoRA-tuned Qwen 2.5 1.5B on consumer hardware; wrapped it in a LangChain RAG pipeline served locally via Ollama.",
    problem:
      "Off-the-shelf LLMs hallucinated on product-specific FAQs. Cloud API costs scaled linearly with traffic and leaked data outside the perimeter.",
    approach: [
      "Scraped company website + policy docs; cleaned and reshaped into instruction-style Q&A pairs.",
      "Embedded the corpus with all-MiniLM-L6-v2 into a LangChain retrieval layer.",
      "Applied QLoRA (4-bit quantised LoRA) on Qwen 2.5 1.5B — efficient enough to fine-tune locally.",
      "Deployed via Ollama and wired into the production RAG chain.",
    ],
    outcomes: [
      { metric: "~60%", label: "fewer hallucinations" },
      { metric: "~40%", label: "FAQ accuracy gain" },
      { metric: "$0", label: "per-query cost" },
    ],
    stack: ["Python", "QLoRA", "LangChain", "SentenceTransformers", "Hugging Face", "Ollama"],
    status: "in production",
  },
  {
    slug: "multichannel-support-bot",
    index: "02",
    tag: "[ RAG · MULTI-CHANNEL ]",
    title: "Multi-Channel RAG Support Bot for Two Brands",
    oneLiner:
      "Single FastAPI backend serving WhatsApp, web, and mobile chat for two products — zero infra duplication.",
    summary:
      "Conversational AI handling FAQs, ticket booking, payment flows, and order status across three channels for two distinct brands. Combines live data with the QLoRA-tuned LLM.",
    problem:
      "Two brands needed conversational support across three channels each. Standing up separate stacks per surface was untenable in headcount and ops.",
    approach: [
      "Single FastAPI service multiplexing WhatsApp (Meta Graph API), web widget, and mobile.",
      "RAG over live structured data sources (Google Sheets, internal APIs).",
      "Brand-aware prompt scaffolding routes tone and policy per product.",
      "Self-hosted LLM via Ollama for privacy + cost control.",
    ],
    outcomes: [
      { metric: "2", label: "brands, 1 backend" },
      { metric: "$500+/mo", label: "API cost saved" },
      { metric: "100%", label: "data privacy (self-hosted)" },
    ],
    stack: ["Python", "FastAPI", "Ollama", "LangChain", "Meta Graph API", "Google Sheets"],
    status: "in production",
  },
  {
    slug: "sales-outreach-automation",
    index: "03",
    tag: "[ AGENTIC AUTOMATION ]",
    title: "AI Sales Outreach + Sentiment-Driven Reply Handling",
    oneLiner:
      "End-to-end outbound pipeline — contact scrape → personalised emails → 24/7 reply triage — all in n8n.",
    summary:
      "From scraping leads to writing five distinct touchpoints with Claude, then auto-classifying every reply with a 6-class intent model and routing accordingly. Zero human in the loop until a qualified lead lands.",
    problem:
      "Manual outbound was eating 10+ hours a week. Templated emails got ignored; reply triage created a never-ending inbox queue.",
    approach: [
      "Scraping + dedup pipeline feeds a single n8n workflow that orchestrates the whole funnel.",
      "Dynamic prompt architecture generates contextually unique emails per lead across 5 follow-ups — no templates.",
      "24/7 reply listener with a 6-class Claude intent classifier (interested, not now, unsubscribe, OOO, hostile, ambiguous).",
      "Auto-unsubscribe + cold-reply re-engagement scheduled per class.",
    ],
    outcomes: [
      { metric: "10+", label: "hrs/week saved" },
      { metric: "100%", label: "manual reply handling eliminated" },
      { metric: "5", label: "personalised touchpoints / lead" },
    ],
    stack: ["n8n", "Claude API", "Webhooks", "Jina AI", "Google Sheets"],
    status: "in production",
  },
  {
    slug: "voice-agent-outbound",
    index: "04",
    tag: "[ VOICE AGENT ]",
    title: "Autonomous Outbound Voice Agent",
    oneLiner:
      "AI calls leads, qualifies them, books demos — with timezone routing, compliance gating, and number fallback.",
    summary:
      "Multi-workflow Retell + n8n orchestration: dials per-timezone, gates on compliance, falls back across numbers. Mid-call function tools give the agent live access to the calendar and pricing.",
    problem:
      "20+ hours a week of manual qualification and demo-booking calls. Timezone errors and missed callbacks were burning leads.",
    approach: [
      "Retell AI handles the conversation; n8n orchestrates the pipeline around it.",
      "Per-lead timezone intelligence + compliance gates (DNC, hours).",
      "Multi-number fallback when primary line fails or is flagged.",
      "Function tools at call-time: real-time calendar reads, demo scheduling, pricing lookups.",
    ],
    outcomes: [
      { metric: "20+", label: "hrs/week eliminated" },
      { metric: "0", label: "human intervention per call" },
      { metric: "End-to-end", label: "qualify → book → confirm" },
    ],
    stack: ["Retell AI", "n8n", "Twilio", "GPT-4o mini", "WhatsApp Business API", "Google Sheets"],
    status: "in production",
  },
];
