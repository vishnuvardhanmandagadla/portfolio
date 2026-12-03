export const projects = [
  {
    no: "01",
    tag: "FINE-TUNING · RAG",
    title: "DOMAIN-ADAPTIVE QLORA FINE-TUNE ON QWEN 2.5",
    oneLiner: "Brand-grounded answers, fully self-hosted — zero per-query API cost.",
    problem:
      "Off-the-shelf LLMs hallucinated on product-specific FAQs. Cloud API costs scaled with traffic — and sent private data outside the perimeter.",
    build: [
      "Scraped company site & policy docs → instruction-style Q&A pairs",
      "Corpus embedded with all-MiniLM-L6-v2 into a LangChain retrieval layer",
      "QLoRA, 4-bit, on Qwen 2.5 1.5B — tuned on consumer hardware",
      "Served locally via Ollama inside the production RAG chain",
    ],
    outcomes: [
      { num: "~60%", label: "FEWER HALLUCINATIONS" },
      { num: "~40%", label: "FAQ ACCURACY GAIN" },
      { num: "$0", label: "PER-QUERY COST" },
    ],
    stack: "PYTHON · QLORA · LANGCHAIN · HUGGING FACE · OLLAMA",
    link: null,
  },
  {
    no: "02",
    tag: "RAG · MULTI-CHANNEL",
    title: "ONE BACKEND, TWO BRANDS, EVERY CHANNEL",
    oneLiner:
      "A single FastAPI service running WhatsApp, web & mobile support for two products.",
    problem:
      "Two brands needed conversational support across three channels each. Separate stacks per surface were untenable in headcount and ops.",
    build: [
      "Single FastAPI service multiplexing WhatsApp (Meta Graph API), web & mobile",
      "RAG over live structured data — Sheets and internal APIs",
      "Brand-aware prompt scaffolding routes tone & policy per product",
      "Self-hosted LLM via Ollama for privacy and cost control",
    ],
    outcomes: [
      { num: "2→1", label: "BRANDS, ONE BACKEND" },
      { num: "$500", sub: "/mo", label: "API COST SAVED" },
      { num: "100%", label: "DATA PRIVACY — SELF-HOSTED" },
    ],
    stack: "PYTHON · FASTAPI · OLLAMA · LANGCHAIN · META GRAPH API",
    link: "https://github.com/vishnuvardhanmandagadla/elevants-bot-",
  },
  {
    no: "03",
    tag: "CONVERSATIONAL AI · VOICE",
    title: "A VOICE AGENT THAT BOOKS THE DEMO",
    oneLiner:
      "AI calls, qualifies and schedules — timezone-aware, compliance-gated, no humans.",
    problem:
      "20+ hours a week of manual qualification and demo-booking calls. Timezone errors and missed callbacks were burning leads.",
    build: [
      "Retell AI drives the conversation; an orchestration layer runs everything around it",
      "Mid-call function tools: live calendar reads, demo booking, pricing lookups",
      "Per-lead timezone intelligence + compliance gates (DNC, calling hours)",
      "Multi-number fallback when a line fails or gets flagged",
    ],
    outcomes: [
      { num: "20+", sub: "hrs", label: "OF CALLS HANDLED BY AI / WK" },
      { num: "0", label: "HUMAN TOUCHES PER CALL" },
      { num: "E2E", label: "QUALIFY → BOOK → CONFIRM" },
    ],
    stack: "RETELL AI · GPT-4o MINI · TWILIO · N8N · WHATSAPP API",
    link: "https://github.com/vishnuvardhanmandagadla/US-CALLING-N8N-WORKFLOW",
  },
  {
    no: "04",
    tag: "LLM AUTOMATION",
    title: "SALES OUTREACH THAT RUNS ITSELF",
    oneLiner:
      "Scrape → personalised emails → 24/7 reply triage. Zero humans in the loop.",
    problem:
      "Manual outbound ate 10+ hours a week. Templated emails got ignored; reply triage was a never-ending inbox queue.",
    build: [
      "Dynamic prompts — contextually unique emails across 5 touchpoints, no templates",
      "24/7 listener with a 6-class Claude intent classifier routing every reply",
      "Auto-unsubscribe and cold-reply re-engagement scheduled per class",
      "Scraping + dedup feeding one n8n workflow that runs the whole funnel",
    ],
    outcomes: [
      { num: "10+", sub: "hrs", label: "SAVED EVERY WEEK" },
      { num: "100%", label: "REPLY HANDLING AUTOMATED" },
      { num: "5", label: "UNIQUE TOUCHPOINTS / LEAD" },
    ],
    stack: "CLAUDE API · N8N · WEBHOOKS · JINA AI",
    link: "https://github.com/vishnuvardhanmandagadla/COLD-MAIL-AUTOMATION",
  },
];

