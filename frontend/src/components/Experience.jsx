import React, { useState } from 'react';

const roles = [
  {
    id: 'planet-tech',
    title: 'Data Scientist',
    org: 'PLANET.TECH',
    place: 'Remote (Austin, TX)',
    dates: 'Aug 2026 - Present',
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
  {
    id: 'neu',
    degree: 'M.S. Information Systems (Data Science focus)',
    school: 'Northeastern University, Boston',
    dates: '2022 - 2024',
    courses: [
      'Application Engineering & Development',
      'Data Science Engineering Methods & Tools',
      'Data Management and Database Design',
      'Advances in Data Science and Architecture',
      'Prompt Engineering for Generative AI',
    ],
  },
  {
    id: 'mu',
    degree: 'B.E. Electronics and Telecommunication',
    school: 'University of Mumbai',
    dates: '2018 - 2022',
    courses: [
      'Structured Programming Approach',
      'OOP using Java',
      'Data Compression & Encryption',
      'Computer Communication Networks',
      'Image Processing & Machine Vision',
      'Database Management Systems',
      'Big Data Analytics',
    ],
  },
];

const timeline = [
  // Set hidden: true to leave an entry off the timeline without deleting it.
  { id: 'mu', kind: 'edu', year: '2018', name: 'B.E. Electronics', org: 'University of Mumbai', edu: 'mu' },
  { id: 'indium', kind: 'work', year: '2021', name: 'Junior Data Scientist', org: 'Indium', role: 'indium', hidden: true },
  { id: 'neu', kind: 'edu', year: '2022', name: 'M.S. Information Systems', org: 'Northeastern University', edu: 'neu' },
  { id: 'tides', kind: 'work', year: '2024', name: 'R&D Intern', org: 'Tides Medical', role: 'tides-medical' },
  { id: 'hai', kind: 'work', year: '2025', name: 'AI Engineer', org: 'Humanitarians AI', role: 'humanitarians-ai' },
  { id: 'bwh', kind: 'work', year: '2025', name: 'Research Assistant II', org: "Brigham and Women's", role: 'bwh' },
  { id: 'planet', kind: 'work', year: '2026', name: 'Data Scientist', org: 'PLANET.TECH', role: 'planet-tech' },
].filter((t) => !t.hidden);

const colors = { edu: '139 92 246', work: '59 130 246' };

const Experience = () => {
  const [active, setActive] = useState(timeline.length - 1);
  const item = timeline[active];
  const job = item.role ? roles.find((r) => r.id === item.role) : null;
  const school = item.edu ? education.find((e) => e.id === item.edu) : null;

  return (
    <section id="education" className="section-padding">
      <div className="max-w-6xl mx-auto">
        <p className="eyebrow">Timeline</p>
        <h2 className="section-title">Education and experience</h2>
        <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground mb-10">
          <span className="inline-flex items-center gap-2">
            <span className="tl-key" style={{ '--tl-rgb': colors.edu }} />
            Education
          </span>
          <span className="inline-flex items-center gap-2">
            <span className="tl-key" style={{ '--tl-rgb': colors.work }} />
            Work
          </span>
          <span className="text-muted-foreground/70">Select a point for details</span>
        </div>

        <div className="tl-scroll">
          <ol className="tl-track" style={{ '--tl-i': active, '--tl-n': timeline.length }}>
            {timeline.map((t, i) => (
              <li key={t.id} className="tl-item">
                <button
                  type="button"
                  className="tl-btn"
                  onClick={() => setActive(i)}
                  aria-pressed={active === i}
                  style={{ '--tl-rgb': colors[t.kind] }}
                >
                  <span className="tl-year">{t.year}</span>
                  <span className="tl-dot" aria-hidden="true" />
                  <span className="tl-name">{t.name}</span>
                  <span className="tl-org">{t.org}</span>
                </button>
              </li>
            ))}
          </ol>
        </div>

        <div key={item.id} className="rounded-xl border bg-card p-6 mt-8 animate-in fade-in-0 duration-300" aria-live="polite">
          <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
            <h3 className="text-lg font-semibold">{job ? job.title : school.degree}</h3>
            <span className="text-sm text-muted-foreground font-mono">{job ? job.dates : school.dates}</span>
          </div>
          <p className="text-muted-foreground">{job ? `${job.org} · ${job.place}` : school.school}</p>
          {job && <p className="mt-3 text-sm leading-relaxed">{job.points[0]}</p>}
          {school && school.courses && (
            <div className="mt-4">
              <p className="text-sm font-medium mb-2">Relevant coursework</p>
              <ul className="flex flex-wrap gap-2">
                {school.courses.map((c) => (
                  <li key={c} className="px-3 py-1 rounded-full border bg-accent/40 text-sm">
                    {c}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default Experience;
