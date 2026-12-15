// Project cards shown on the site. Numbers here should match each repo's README.

export const categories = ['All', 'LLMs & Agents', 'MLOps', 'Time Series & Anomaly Detection', 'Healthcare & Bio'];

export const projects = [
  {
    id: 'flaky-test-triage',
    title: 'Flaky Test Triage',
    icon: 'bug',
    accent: 'from-violet-600 to-indigo-600',
    metric: { value: '~50% fewer', label: 'wasted fixes on unseen projects, with a quarter of the reruns' },
    chart: {
      title: 'Unseen projects, compared with rerunning every failure',
      bars: [
        { label: 'Wasted fixes avoided', value: 0.5, display: '~50%' },
        { label: 'Reruns used', value: 0.25, display: '~25%' },
      ],
    },
    tags: ['MLOps', 'Developer Tools', 'Agents'],
    category: ['LLMs & Agents', 'MLOps'],
    description:
      'Predicts whether a failing Java test is flaky, so a coding agent can rerun it before trying to fix code that was never broken.',
    tech: ['Python', 'scikit-learn', 'MLflow', 'MCP', 'Docker', 'GitHub Actions'],
    highlights: [
      'Trained on 22,179 tests from 23 open-source Java projects (FlakeFlagger), 810 of them flaky',
      'Simulates the cost of always fixing, always rerunning, model-gated reruns and a perfect oracle',
      'On projects seen in training, gets close to the benefit of rerunning every failure with a third of the reruns',
      'Models tracked and registered in MLflow, served to agents as an MCP tool',
      'Also tested on a second dataset (IDoFT), where it does only slightly better than chance',
    ],
    github: 'https://github.com/Animesh352/flaky-test-triage',
  },
  {
    id: 'wearable-anomaly-service',
    title: 'Wearable Anomaly Service',
    icon: 'activity',
    accent: 'from-rose-500 to-orange-500',
    metric: { value: '35 of 64', label: 'COVID-19 cases flagged at about one false alert every two months' },
    chart: {
      title: 'Share of COVID-19 cases caught (95% CI)',
      bars: [
        { label: 'Chance', value: 0.37, display: '0.37' },
        { label: 'Shipped rule', value: 0.55, ci: [0.42, 0.67], display: '0.55' },
      ],
    },
    tags: ['Anomaly Detection', 'Time Series', 'MLOps'],
    category: ['Time Series & Anomaly Detection', 'MLOps', 'Healthcare & Bio'],
    description:
      "Flags nights when a person's resting heart rate from a smartwatch looks unusual for them, served as an API with drift monitoring.",
    tech: ['Python', 'FastAPI', 'Docker', 'SQLite', 'Prometheus', 'Grafana'],
    highlights: [
      'Built on the Stanford COVID-19 Wearables data: about 2,000 people and 249k person-days',
      'Catch rate of 0.55 (95% CI 0.42 to 0.67) against a chance rate of 0.37',
      'Five detectors compared in 5-fold cross-validation at the same false alert rate',
      'Scores use only earlier nights, with a unit test that checks for leakage',
      'PSI and KS drift checks, Prometheus metrics and a Grafana dashboard',
    ],
    github: 'https://github.com/Animesh352/wearable-anomaly-service',
  },
  {
    id: 'ade-lora',
    title: 'Adverse Drug Event Extraction with LoRA',
    icon: 'sparkles',
    accent: 'from-emerald-500 to-teal-600',
    metric: { value: '0.22 to 0.66', label: 'exact pair F1, best prompting baseline vs. LoRA fine-tune' },
    chart: {
      title: 'Exact pair F1 on held-out abstracts (95% CI)',
      bars: [
        { label: 'Best prompting', value: 0.22, display: '0.22' },
        { label: 'LoRA fine-tune', value: 0.66, ci: [0.626, 0.697], display: '0.66' },
      ],
    },
    tags: ['LLM Fine-tuning', 'NLP', 'Information Extraction'],
    category: ['LLMs & Agents', 'Healthcare & Bio'],
    description:
      'LoRA fine-tune of Flan-T5 base that pulls (drug, adverse effect) pairs out of medical case-report sentences.',
    tech: ['Python', 'PyTorch', 'Hugging Face', 'PEFT', 'Flan-T5'],
    highlights: [
      'Trains 2.67% of the parameters into a 26 MB adapter, on 4 CPU cores with no GPU',
      'Tested on 2,010 sentences from 297 abstracts kept out of training (95% CI 0.626 to 0.697)',
      'Detection precision rose from 0.64 to 0.85 after training on all negative sentences',
      'Error analysis found some false alarms are likely missing labels in the corpus',
    ],
    github: 'https://github.com/Animesh352/ade-lora',
  },
  {
    id: 'streamdesk-ai',
    title: 'StreamDesk AI',
    icon: 'zap',
    accent: 'from-sky-500 to-blue-600',
    metric: { value: 'Real time', label: 'support ticket triage with an LLM worker and a live dashboard' },
    tags: ['GenAI', 'Event-driven', 'Streaming'],
    category: ['LLMs & Agents'],
    description:
      'Event-driven support ticket triage: an API publishes tickets to a stream and an LLM worker sets priority, routing and a draft response.',
    tech: ['FastAPI', 'Redpanda (Kafka)', 'OpenAI', 'Docker'],
    highlights: [
      'FastAPI producer publishes to Redpanda, a worker consumes and triages',
      'Fallback logic keeps tickets flowing when the LLM API fails',
      'Runs locally with one Docker Compose command',
      'Live dashboard filtered by priority and provider',
    ],
    github: 'https://github.com/Animesh352/streamdesk-ai',
  },
  {
    id: 'llm-agent-bench',
    title: 'LLM Agent Bench',
    icon: 'bot',
    accent: 'from-fuchsia-500 to-purple-600',
    metric: { value: '3 agents vs. 1', label: 'planner, solver and reviewer compared with a single model call' },
    tags: ['Multi-agent', 'LLM Evaluation'],
    category: ['LLMs & Agents', 'MLOps'],
    description:
      'Benchmarks whether a planner, solver and reviewer workflow beats a single model call on the same tasks.',
    tech: ['LangGraph', 'FastAPI', 'PostgreSQL', 'MLflow'],
    highlights: [
      'One provider layer for local, OpenAI and Anthropic models',
      'Benchmark runner over JSONL task sets with exact, numeric and keyword scoring',
      'Results stored in Postgres and tracked in MLflow',
      'Local demo runs without API keys',
    ],
    github: 'https://github.com/Animesh352/llm-agent-bench',
  },
  {
    id: 'supply-chain',
    title: 'Supply Chain Demand Forecasting',
    icon: 'trending',
    accent: 'from-amber-500 to-orange-600',
    metric: { value: 'M5 retail', label: 'demand forecasts turned into reorder points and safety stock' },
    tags: ['Forecasting', 'Time Series', 'Optimization'],
    category: ['Time Series & Anomaly Detection'],
    description:
      'Forecasts retail demand and turns the forecast into inventory decisions, served through an API and a dashboard.',
    tech: ['Python', 'XGBoost', 'FastAPI', 'Streamlit', 'Evidently'],
    highlights: [
      'Lag, rolling, calendar and price features on multi-table retail data',
      'XGBoost validated with MAE, RMSE and RMSSE',
      'Safety stock, reorder point, EOQ and Monte Carlo risk simulation',
    ],
    github: 'https://github.com/Animesh352/Supply-Chain-Demand-Forecasting',
  },
  {
    id: 'lung-subtype-explorer',
    title: 'Lung Cancer Subtype Explorer',
    icon: 'dna',
    accent: 'from-cyan-500 to-teal-600',
    metric: { value: 'LUAD vs. LUSC', label: 'subtype classifier on TCGA RNA-seq with SHAP gene rankings' },
    tags: ['Genomics', 'Explainable ML'],
    category: ['Healthcare & Bio'],
    description:
      'Classifies lung cancer subtypes from gene expression and lets you browse which genes drive each prediction.',
    tech: ['XGBoost', 'R (limma)', 'SHAP', 'FastAPI', 'PostgreSQL'],
    highlights: [
      'Differential expression pipeline in R picks the input genes',
      'XGBoost and logistic regression classifiers',
      'REST API with a PostgreSQL backend over the TCGA cohort',
    ],
    github: 'https://github.com/Animesh352/lung-subtype-explorer',
  },
  {
    id: 'infant-mri',
    title: 'Infant MRI ML Suite',
    icon: 'brain',
    accent: 'from-indigo-500 to-blue-700',
    metric: { value: 'Brain age', label: 'prediction and model benchmarks on infant MRI' },
    tags: ['Medical Imaging', 'Deep Learning'],
    category: ['Healthcare & Bio'],
    description:
      'Configurable experiments for infant brain MRI age prediction and model benchmarking, with a Streamlit app to run them.',
    tech: ['PyTorch', 'TensorFlow', 'Streamlit'],
    highlights: [
      'Dataset validation, training, evaluation and reporting in one workflow',
      'Streamlit UI for data checks, training runs, reports and benchmark results',
    ],
    github: 'https://github.com/Animesh352/Infant_mri',
  },
];
