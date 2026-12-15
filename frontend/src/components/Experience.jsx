import React from 'react';

const roles = [
  {
    id: 'planet-tech',
    title: 'Data Scientist',
    org: 'PLANET.TECH',
    place: 'Remote (Austin, TX)',
    dates: 'Mar 2026 - Present',
    points: [
      'Own most of the data work behind the company\'s monitoring product.',
      'Build data cleaning pipelines, classification and anomaly detection models, baseline monitoring and user segmentation.',
    ],
  },
  {
    id: 'bwh',
    title: 'Research Assistant II, Data Science and AI',
    org: "Brigham and Women's Hospital, Division of Newborn Medicine",
    place: 'Boston, MA',
    dates: 'Aug 2025 - Feb 2026',
    points: [
      'Built MATLAB batch pipelines for multi-channel neonatal physiological data, cutting preprocessing time by 67 percent.',
      'Evaluated CNN-LSTM models for continuous blood pressure prediction from PPG and NIRS-PPG signals, including their error patterns and failure modes.',
      'Built and validated an LLM-based assistant for grading clinical reports,, reaching 90 percent numeric scoring accuracy.',
    ],
  },
  {
    id: 'humanitarians-ai',
    title: 'AI Engineer (project based)',
    org: 'Humanitarians AI',
    place: 'Boston, MA',
    dates: 'Jan 2025 - Jun 2025',
    points: [
      'Built multi-agent LLM workflows on the OpenAI and Claude APIs with structured prompt pipelines.',
      'Built a Streamlit dashboard to track agent outputs and prompt performance across iterations.',
    ],
  },
  {
    id: 'tides-medical',
    title: 'R&D Advanced Intern, Data Science',
    org: 'Tides Medical',
    place: 'Wayland, MA',
    dates: 'Jun 2024 - Dec 2024',
    points: [
      'Wrote Python ETL workflows with schema validation and integrity checks.',
      'Automated statistical testing (t-tests, Kruskal-Wallis) and fed the results into dashboards.',
    ],
  },
  {
    id: 'indium',
    title: 'Junior Data Scientist',
    org: 'Indium',
    place: 'Mumbai, India',
    dates: 'Jan 2021 - Aug 2022',
    points: [
      'Wrote SQL transformations on SAP ERP data and built Power BI dashboards for client reporting.',
      'Built churn prediction, recommendation and ARIMA and XGBoost demand forecasting models.',
    ],
  },
];

const education = [
  { id: 'neu', degree: 'M.S. Information Systems (Data Science focus)', school: 'Northeastern University, Boston', dates: '2022 - 2024' },
  { id: 'mu', degree: 'B.E. Electronics and Telecommunication', school: 'University of Mumbai', dates: '2018 - 2022' },
];

const Experience = () => (
  <section id="experience" className="section-padding">
    <div className="max-w-4xl mx-auto">
      <p className="eyebrow">Where I have worked</p>
      <h2 className="section-title mb-10">Experience</h2>
      <ol className="relative border-l border-border ml-2 space-y-10">
        {roles.map((r) => (
          <li key={r.id} className="pl-6 relative">
            <span className="absolute -left-[5px] top-2 h-2.5 w-2.5 rounded-full bg-primary" aria-hidden="true" />
            <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
              <h3 className="text-lg font-semibold">{r.title}</h3>
              <span className="text-sm text-muted-foreground font-mono">{r.dates}</span>
            </div>
            <p className="text-muted-foreground">
              {r.org} <span className="text-muted-foreground/70">· {r.place}</span>
            </p>
            <ul className="mt-3 space-y-1.5 list-disc pl-5 text-sm leading-relaxed">
              {r.points.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          </li>
        ))}
      </ol>

      <h3 className="text-lg font-semibold mt-14 mb-4">Education</h3>
      <ul className="space-y-3">
        {education.map((e) => (
          <li key={e.id} className="flex flex-col sm:flex-row sm:justify-between gap-1">
            <span>
              <span className="font-medium">{e.degree}</span>
              <span className="text-muted-foreground">, {e.school}</span>
            </span>
            <span className="text-sm text-muted-foreground font-mono">{e.dates}</span>
          </li>
        ))}
      </ul>
    </div>
  </section>
);

export default Experience;
