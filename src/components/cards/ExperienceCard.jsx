// src/components/cards/ExperienceCard.jsx
import { experience } from '../../data/portfolio';

const BriefcaseIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect width="20" height="14" x="2" y="7" rx="2" ry="2" />
    <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
  </svg>
);

export default function ExperienceCard() {
  return (
    <div
      className="bento-card col-span-12 animate-fade-up"
      style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}
    >
      <div className="section-label" style={{ marginBottom: '0px' }}>Experience</div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        {experience.map((item) => (
          <div
            key={`${item.company}-${item.role}-${item.period}`}
            style={{
              display: 'flex',
              alignItems: 'flex-start',
              gap: '14px',
              padding: '14px 16px',
              borderRadius: 'var(--radius-sm)',
              backgroundColor: 'var(--bg-subtle)',
              border: '1px solid var(--border)',
              flexWrap: 'wrap',
            }}
          >
            {item.logo ? (
              <div
                style={{
                  height: '38px',
                  padding: '0 10px',
                  borderRadius: '10px',
                  backgroundColor: '#ffffff',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                  border: '1px solid var(--border)',
                  boxShadow: 'var(--shadow-sm)',
                }}
              >
                <img
                  src={item.logo}
                  alt={`${item.company} logo`}
                  style={{ height: '14px', width: 'auto', display: 'block' }}
                />
              </div>
            ) : (
              <div
                style={{
                  width: '36px',
                  height: '36px',
                  borderRadius: '10px',
                  backgroundColor: 'var(--bg-card)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'var(--accent)',
                  flexShrink: 0,
                  border: '1px solid var(--border)',
                }}
              >
                <BriefcaseIcon />
              </div>
            )}

            <div style={{ minWidth: '200px', flex: 1, display: 'flex', flexDirection: 'column', gap: '6px' }}>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'flex-start',
                  gap: '12px',
                  flexWrap: 'wrap',
                }}
              >
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                    <span style={{ fontSize: '15px', fontWeight: '600', color: 'var(--text-primary)' }}>
                      {item.role}
                    </span>
                    {item.current && (
                      <span
                        style={{
                          fontSize: '10px',
                          fontWeight: '600',
                          letterSpacing: '0.06em',
                          textTransform: 'uppercase',
                          color: 'var(--accent)',
                          backgroundColor: 'var(--accent-soft)',
                          padding: '2px 8px',
                          borderRadius: '99px',
                        }}
                      >
                        Current
                      </span>
                    )}
                  </div>
                  <div style={{ fontSize: '13px', fontWeight: '500', color: 'var(--text-secondary)', marginTop: '2px' }}>
                    {item.company}
                  </div>
                </div>

                <span className="project-year" style={{ flexShrink: 0 }}>
                  {item.period}
                </span>
              </div>

              {item.description && (
                <p style={{ fontSize: '13px', color: 'var(--text-secondary)', lineHeight: '1.6' }}>
                  {item.description}
                </p>
              )}

              {item.skills && item.skills.length > 0 && (
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginTop: '2px' }}>
                  {item.skills.map((skill) => (
                    <span key={skill} className="tag">{skill}</span>
                  ))}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
