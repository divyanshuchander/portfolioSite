// src/components/cards/EducationCard.jsx
import { education } from '../../data/portfolio';

const BookIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20" />
  </svg>
);

export default function EducationCard() {
  return (
    <section
      className="bento-card col-span-12 animate-fade-up"
      aria-label="Education"
      style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}
    >
      <div className="section-label" style={{ marginBottom: '0px' }}>Education</div>

      <div className="education-grid">
        {education.map((edu) => (
          <div key={edu.shortName} className="education-item">
            <div
              style={{
                width: '34px',
                height: '34px',
                borderRadius: '9px',
                backgroundColor: 'var(--bg-card)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'var(--accent)',
                flexShrink: 0,
                border: '1px solid var(--border)',
              }}
            >
              <BookIcon />
            </div>
            <div style={{ minWidth: 0, flex: 1 }}>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'flex-start',
                  gap: '10px',
                  flexWrap: 'wrap',
                }}
              >
                <div className="card-heading-sm">
                  {edu.school}
                </div>
                <span className="meta-date" style={{ flexShrink: 0, paddingTop: '2px' }}>
                  {edu.period}
                </span>
              </div>
              <div className="card-subtitle" style={{ color: 'var(--text-secondary)', marginTop: '3px' }}>
                {edu.degree}
              </div>
              {edu.highlights && edu.highlights.length > 0 && (
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginTop: '8px' }}>
                  {edu.highlights.map((h) => (
                    <span key={h} className="tag tag-mono">
                      {h}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
