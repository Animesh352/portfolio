import React from 'react';
import { Sparkles, Bot, Server, LineChart } from 'lucide-react';

const areas = [
  {
    id: 'llm',
    icon: Sparkles,
    tint: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400',
    title: 'LLMs and fine-tuning',
    text: 'Fine-tuning open models with LoRA, comparing them against prompting, and measuring the gap on data the model never saw.',
    tools: ['Hugging Face', 'PEFT', 'Flan-T5', 'OpenAI', 'Anthropic'],
  },
  {
    id: 'agents',
    icon: Bot,
    tint: 'bg-violet-500/10 text-violet-600 dark:text-violet-400',
    title: 'Agents and MCP',
    text: 'MCP servers that give coding agents new tools, and benchmarks that test whether multi-agent workflows beat a single call.',
    tools: ['MCP', 'LangGraph', 'Tool calling'],
  },
  {
    id: 'mlops',
    icon: Server,
    tint: 'bg-sky-500/10 text-sky-600 dark:text-sky-400',
    title: 'ML systems and MLOps',
    text: 'Models served behind FastAPI in Docker, tracked in MLflow, with drift checks, dashboards and CI.',
    tools: ['MLflow', 'FastAPI', 'Docker', 'Prometheus', 'GitHub Actions'],
  },
  {
    id: 'ts',
    icon: LineChart,
    tint: 'bg-orange-500/10 text-orange-600 dark:text-orange-400',
    title: 'Forecasting and anomaly detection',
    text: 'Time series models for retail demand and sensor data, including detectors that flag unusual readings per person or per device.',
    tools: ['XGBoost', 'scikit-learn', 'PyTorch', 'pandas'],
  },
];

const Focus = () => (
  <section id="focus" className="section-padding">
    <div className="max-w-6xl mx-auto">
      <p className="eyebrow">What I work on</p>
      <h2 className="section-title mb-10">Focus areas</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {areas.map(({ id, icon: Icon, tint, title, text, tools }) => (
          <div key={id} className="rounded-xl border bg-card p-6 flex flex-col gap-4 hover:-translate-y-1 hover:shadow-lg transition-all duration-300">
            <span className={`inline-flex h-11 w-11 items-center justify-center rounded-lg ${tint}`}>
              <Icon className="h-6 w-6" aria-hidden="true" />
            </span>
            <h3 className="font-semibold text-lg leading-snug">{title}</h3>
            <p className="text-sm text-muted-foreground leading-relaxed flex-grow">{text}</p>
            <ul className="flex flex-wrap gap-1.5">
              {tools.map((t) => (
                <li key={t} className="text-xs font-mono px-2 py-0.5 rounded bg-accent">
                  {t}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default Focus;
