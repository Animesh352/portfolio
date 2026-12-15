// Project cards shown on the site. Numbers here should match each repo's README.

export const featuredProjects = [
  {
    id: 'flaky-test-triage',
    title: 'Flaky Test Triage',
    summary:
      'Predicts whether a failing Java test is flaky, so a coding agent can rerun it before spending time on a fix. Models are tracked and registered in MLflow and served to agents through an MCP server.',
    results: [
      { value: '22,179', label: 'tests from 23 open-source Java projects (FlakeFlagger data)' },
      { value: '~half', label: 'of wasted fixes avoided on unseen projects, with about a quarter of the reruns' },
    ],
    notes: [
      'Fix-attempt simulation compares always fix, always rerun, model-gated rerun and an oracle',
      'Leave-project-out evaluation, plus a second dataset (IDoFT) where the models do only slightly better than chance',
    ],
    tech: ['Python', 'scikit-learn', 'MLflow', 'MCP', 'Docker', 'GitHub Actions'],
    github: 'https://github.com/Animesh352/flaky-test-triage',
  },
  {
    id: 'wearable-anomaly-service',
    title: 'Wearable Anomaly Service',
    summary:
      "Watches a person's overnight resting heart rate from a smartwatch and flags nights that look unusual for that person. Trained and evaluated on the public Stanford COVID-19 Wearables data and served as a FastAPI app in Docker with drift checks.",
    results: [
      { value: '35 of 64', label: 'COVID-19 cases caught at about one false alert every two months (chance rate 0.37)' },
      { value: '5', label: 'detectors compared at the same false alert rate, and the simple rule held up' },
    ],
    notes: [
      'Every score uses only earlier nights, with a unit test that checks for leakage',
      'PSI and KS drift checks, Prometheus metrics and a Grafana dashboard through Docker Compose',
    ],
    tech: ['Python', 'FastAPI', 'Docker', 'SQLite', 'Prometheus', 'Grafana'],
    github: 'https://github.com/Animesh352/wearable-anomaly-service',
  },
  {
    id: 'ade-lora',
    title: 'Adverse Drug Event Extraction with LoRA',
    summary:
      'LoRA fine-tuning of Flan-T5 base to pull (drug, adverse effect) pairs out of medical case-report sentences, with prompting baselines, a document-disjoint test set and an error analysis.',
    results: [
      { value: '0.220 to 0.660', label: 'exact pair F1 on held-out abstracts, best prompting baseline vs. LoRA' },
      { value: '2.67%', label: 'of parameters trained, on 4 CPU cores with no GPU' },
    ],
    notes: [
      '95% bootstrap intervals on 2,010 test sentences from 297 held-out abstracts',
      'Hand audit of false alarms, some of which look like missing labels in the corpus',
    ],
    tech: ['Python', 'PyTorch', 'Hugging Face', 'PEFT', 'Flan-T5'],
    github: 'https://github.com/Animesh352/ade-lora',
  },
];

export const otherProjects = [
  {
    id: 'streamdesk-ai',
    title: 'StreamDesk AI',
    summary:
      'Event-driven support ticket triage. A FastAPI producer publishes to Redpanda, a worker runs LLM triage with a fallback when the API fails, and results show up in a live dashboard.',
    tech: ['FastAPI', 'Kafka', 'OpenAI', 'Docker'],
    github: 'https://github.com/Animesh352/streamdesk-ai',
  },
  {
    id: 'llm-agent-bench',
    title: 'LLM Agent Bench',
    summary:
      'Tests whether a planner, solver and reviewer workflow beats a single model call, with a provider layer for local, OpenAI and Anthropic models and MLflow tracking.',
    tech: ['LangGraph', 'FastAPI', 'PostgreSQL', 'MLflow'],
    github: 'https://github.com/Animesh352/llm-agent-bench',
  },
  {
    id: 'lung-subtype-explorer',
    title: 'Lung Cancer Subtype Explorer',
    summary:
      'FastAPI service over TCGA RNA-seq data for LUAD vs. LUSC classification, with a limma differential expression pipeline in R and a SHAP-ranked gene browser.',
    tech: ['XGBoost', 'R', 'SHAP', 'PostgreSQL'],
    github: 'https://github.com/Animesh352/lung-subtype-explorer',
  },
  {
    id: 'supply-chain',
    title: 'Supply Chain Demand Forecasting',
    summary:
      'Demand forecasting on the M5 retail data with lag, rolling, calendar and price features, then safety stock, reorder points and Monte Carlo risk simulation behind an API and a dashboard.',
    tech: ['XGBoost', 'FastAPI', 'Streamlit', 'Evidently'],
    github: 'https://github.com/Animesh352/Supply-Chain-Demand-Forecasting',
  },
  {
    id: 'infant-mri',
    title: 'Infant MRI ML Suite',
    summary:
      'Configurable experiments for infant brain MRI age prediction and model benchmarking, with dataset validation and a Streamlit UI for training runs and reports.',
    tech: ['PyTorch', 'TensorFlow', 'Streamlit'],
    github: 'https://github.com/Animesh352/Infant_mri',
  },
];
