import React from 'react';

const groups = [
  { id: 'languages', title: 'Languages and data', items: ['Python', 'SQL', 'R', 'MATLAB', 'PostgreSQL', 'SQLite'] },
  { id: 'ml', title: 'Machine learning', items: ['scikit-learn', 'XGBoost', 'PyTorch', 'TensorFlow', 'SHAP', 'Time-series forecasting', 'Anomaly detection'] },
  { id: 'llm', title: 'LLMs and NLP', items: ['Hugging Face', 'LoRA / PEFT', 'LangGraph', 'OpenAI and Anthropic APIs', 'MCP', 'Evaluation design'] },
  { id: 'mlops', title: 'MLOps and serving', items: ['MLflow', 'FastAPI', 'Docker', 'GitHub Actions', 'Prometheus', 'Grafana', 'Kafka'] },
  { id: 'data-eng', title: 'Data engineering', items: ['ETL pipelines', 'Airflow', 'Spark', 'dbt', 'Azure Data Factory', 'AWS (S3, Glue, Lambda)'] },
  { id: 'domains', title: 'Domains', items: ['Clinical ML', 'Physiological signals', 'Wearables', 'Forecasting'] },
];

const Skills = () => (
  <section id="skills" className="section-padding">
    <div className="max-w-6xl mx-auto">
      <h2 className="section-title">Skills</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-8">
        {groups.map((g) => (
          <div key={g.id}>
            <h3 className="text-sm font-semibold uppercase tracking-wide text-muted-foreground mb-3">{g.title}</h3>
            <ul className="flex flex-wrap gap-2">
              {g.items.map((s) => (
                <li key={s} className="px-3 py-1 rounded-full border text-sm">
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
