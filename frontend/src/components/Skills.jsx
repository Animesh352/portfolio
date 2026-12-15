import React from 'react';
import { Sparkles, Brain, Server, Database, Code2, Layers } from 'lucide-react';

const groups = [
  { id: 'llm', accent: 'from-violet-600 to-fuchsia-500', chip: '196 181 253', icon: Sparkles, title: 'LLMs and agents', items: ['LoRA / PEFT fine-tuning', 'Hugging Face', 'MCP servers', 'LangGraph', 'OpenAI and Anthropic APIs', 'LLM evaluation'] },
  { id: 'ml', accent: 'from-sky-500 to-blue-600', chip: '125 211 252', icon: Brain, title: 'Machine learning', items: ['PyTorch', 'TensorFlow', 'scikit-learn', 'XGBoost', 'SHAP', 'Time series forecasting', 'Anomaly detection'] },
  { id: 'mlops', accent: 'from-emerald-500 to-teal-600', chip: '110 231 183', icon: Server, title: 'MLOps and serving', items: ['MLflow', 'FastAPI', 'Docker', 'GitHub Actions', 'Prometheus', 'Grafana', 'Kafka'] },
  { id: 'data-eng', accent: 'from-amber-500 to-orange-600', chip: '252 211 77', icon: Database, title: 'Data engineering', items: ['ETL pipelines', 'Airflow', 'Spark', 'dbt', 'Azure Data Factory', 'AWS (S3, Glue, Lambda)'] },
  { id: 'languages', accent: 'from-rose-500 to-fuchsia-500', chip: '253 164 175', icon: Code2, title: 'Languages', items: ['Python', 'SQL', 'R', 'MATLAB', 'PostgreSQL', 'SQLite'] },
  { id: 'domains', accent: 'from-cyan-500 to-teal-600', chip: '103 232 249', icon: Layers, title: 'Domains', items: ['Developer tools', 'Retail and supply chain', 'Wearables and sensors', 'Healthcare'] },
];

const Skills = () => (
  <section id="skills" className="section-padding bg-slate-950 text-slate-100">
    <div className="max-w-6xl mx-auto">
      <p className="eyebrow !text-sky-400">Toolkit</p>
      <h2 className="section-title mb-10">Skills</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {groups.map(({ id, icon: Icon, title, items, accent, chip }) => (
          <div key={id} className="skill-card rounded-xl border border-white/10 bg-white/5 p-6 transition-colors" style={{ '--chip': chip }}>
            <h3 className="flex items-center gap-3 font-semibold mb-4">
              <span className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br ${accent} text-white shadow-md`}>
                <Icon className="h-5 w-5" aria-hidden="true" />
              </span>
              {title}
            </h3>
            <ul className="flex flex-wrap gap-2">
              {items.map((s) => (
                <li key={s} className="skill-chip px-3 py-1 rounded-full text-sm">
                  {s}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default Skills;
