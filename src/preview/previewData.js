export const CLASSIC_ABOUT = {
  headerNumber: "( 05 )",
  headerLabel: "ABOUT · THE PRACTITIONER'S LEDGER",
  
  headline: "I don't write prompts. I engineer the perimeter, the memory, and the guardrails.",
  
  lede: "Production AI begins where the notebook ends — turning raw open weights into deterministic, self-healing infrastructure that enterprises can trust with real revenue and real customers.",

  manifestoParagraphs: [
    "Most AI projects die as fragile demos because they treat LLMs as magic black boxes. In production, raw models hallucinate, APIs go down, and token bills explode. My practice is built around the opposite philosophy: strict domain grounding, fine-tuned local weights, deterministic tool execution, and end-to-end telemetry.",
    "At EventTitans, I own the entire AI infrastructure — from 25+ self-hosted event-driven automation pipelines to an autonomous voice qualification agent and a domain-adapted Qwen 2.5 model tuned via QLoRA. I write the Python services, structure the retrieval layers, wire up MCP protocols, and enforce the evaluation suites that keep hallucinations near zero.",
    "Whether self-hosting 4-bit quantized open models on local infrastructure to protect private data or orchestrating frontier Claude agents with complex tool-use loops, every system I ship is built to run 24/7 without someone needing to watch it."
  ],

  ledgerRecords: [
    {
      no: "01",
      category: "CURRENT TENURE",
      title: "AI Automation Engineer",
      entity: "EventTitans (Elevents Metaestate Pvt. Ltd.)",
      period: "MAY 2025 — PRESENT",
      location: "HYDERABAD, IN",
      status: "ACTIVE ENGAGEMENT",
      thesis: "Sole architectural owner of enterprise-wide AI automation, self-hosted LLM backends, and multi-channel conversational infrastructure.",
      deliverables: [
        "Architected and maintain 25+ production automation pipelines handling lead triage, webhook event handling, and cross-platform sync with 99.9% uptime.",
        "Engineered domain-adaptive QLoRA fine-tune on Qwen 2.5 1.5B, replacing cloud API dependencies and saving $500+/month in recurring operational expenditure.",
        "Built and deployed an end-to-end outbound voice agent (Retell AI + Twilio + n8n) executing 20+ hours/week of live qualification calls with 0 human touches.",
        "Constructed unified FastAPI service multiplexing WhatsApp (Meta Graph API), Web, and Mobile support against structured internal data stores."
      ],
      stack: ["Python", "FastAPI", "QLoRA", "Ollama", "Retell AI", "LangChain", "n8n", "Meta Graph API"]
    },
    {
      no: "02",
      category: "SPECIALIZATION",
      title: "Open-Weight Fine-Tuning & Quantization",
      entity: "Hugging Face · PEFT · QLoRA · Ollama",
      period: "2024 — PRESENT",
      location: "SYSTEMS",
      status: "PRODUCTION PRACTICE",
      thesis: "Adapting compact 1.5B–8B parameter models to domain-specific lexicons, achieving frontier-level accuracy on specialized tasks at zero per-query cloud cost.",
      deliverables: [
        "Dataset curation: synthetic Q&A generation, deduplication, instruction-tuning schema design.",
        "4-bit NF4 quantized LoRA fine-tuning on consumer-grade compute hardware.",
        "Self-hosted inference deployment via Ollama and vLLM with local vector memory."
      ],
      stack: ["QLoRA", "Unsloth", "PyTorch", "Hugging Face TRL", "Qwen 2.5", "Llama 3.2"]
    },
    {
      no: "03",
      category: "SPECIALIZATION",
      title: "Agentic Tool Use & MCP Architecture",
      entity: "Model Context Protocol · Claude API · Tool Use",
      period: "2025 — PRESENT",
      location: "ARCHITECTURE",
      status: "PRODUCTION PRACTICE",
      thesis: "Designing autonomous agent loops with deterministic guardrails, function calling, stateful memory, and external API invocation.",
      deliverables: [
        "Connected LLMs to enterprise databases, calendars, and communication channels via MCP.",
        "Implemented deterministic eval harnesses to benchmark latency, accuracy, and tool call reliability.",
        "Multi-agent task routing with LangGraph and CrewAI for complex asynchronous workflows."
      ],
      stack: ["MCP", "Claude 3.5 Sonnet", "LangGraph", "LangChain", "CrewAI", "FastAPI"]
    },
    {
      no: "04",
      category: "SPECIALIZATION",
      title: "Grounded RAG & Retrieval Pipelines",
      entity: "FAISS · ChromaDB · Hybrid Search",
      period: "2024 — PRESENT",
      location: "DATA INFRA",
      status: "PRODUCTION PRACTICE",
      thesis: "Bridging the gap between static training data and live operational truth through dense embedding indices, chunking strategies, and hybrid re-ranking.",
      deliverables: [
        "Sub-100ms vector search across live Google Sheets, relational databases, and enterprise documentation.",
        "Strict grounding prompts and citation guardrails preventing hallucinated commitments.",
        "Telemetry and observability loops logging retrieval precision and context relevance."
      ],
      stack: ["FAISS", "ChromaDB", "all-MiniLM-L6-v2", "Sentence Transformers", "FastAPI"]
    },
    {
      no: "05",
      category: "ACCREDITATIONS",
      title: "Industry Certifications & Credentials",
      entity: "Anthropic Academy & Databricks",
      period: "2025 — 2026",
      location: "VERIFIED",
      status: "CREDENTIALED",
      thesis: "Formal validation in frontier LLM development, prompt architecture, and enterprise Generative AI foundations.",
      deliverables: [
        "Developing with Anthropic's Claude API — Anthropic Academy (2026)",
        "Generative AI Fundamentals — Databricks (2025)"
      ],
      stack: ["Claude API", "Databricks", "LLMOps", "Evaluation Benchmark"]
    }
  ],

  principles: [
    {
      no: "01",
      name: "The Perimeter First",
      body: "Never expose naked LLMs to user-facing production. Enforce schema validation, rate limits, intent classification, and deterministic fallback routines at the boundary."
    },
    {
      no: "02",
      name: "Sovereign Inference",
      body: "Self-host whenever client privacy or high-volume query economics matter. Cloud models for creative frontier reasoning; local fine-tunes for high-throughput domain truth."
    },
    {
      no: "03",
      name: "Measured or It Didn't Happen",
      body: "A feature without evals, latency benchmarks, and error logging is just a prototype. If you can't measure the hallucination rate across 1,000 queries, it's not ready to ship."
    }
  ],

  metaBar: {
    location: "HYDERABAD, INDIA",
    timezone: "IST · UTC+5:30",
    experience: "AI AUTOMATION ENGINEER @ EVENTTITANS",
    availability: "OPEN FOR IMPACTFUL ROLES & ARCHITECTURAL CONSULTING",
    email: "vishnuvardhanmandagadla@gmail.com",
    github: "https://github.com/vishnuvardhanmandagadla",
    linkedin: "https://www.linkedin.com/in/vishnu-vardhan-412962285",
    phone: "+91 91103 60929",
    resume: "/assets/Vishnu_Resume.pdf"
  }
};
