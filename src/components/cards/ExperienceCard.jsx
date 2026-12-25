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
        {experience.map((item) => {
          const roles = item.roles && item.roles.length > 0
            ? item.roles
            : [
                {
                  role: item.role,
                  period: item.period,
                  current: item.current,
                  description: item.description,
                  skills: item.skills,
                },
              ];
          const hasMultipleRoles = roles.length > 1;

          return (
            <div
              key={`${item.company}-${item.period}`}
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

              <div style={{ minWidth: '200px', flex: 1, display: 'flex', flexDirection: 'column', gap: hasMultipleRoles ? '12px' : '6px' }}>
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
                    {hasMultipleRoles ? (
                      <div style={{ fontSize: '15px', fontWeight: '600', color: 'var(--text-primary)' }}>
                        {item.company}
                      </div>
                    ) : (
                      <>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                          <span style={{ fontSize: '15px', fontWeight: '600', color: 'var(--text-primary)' }}>
                            {roles[0].role}
                          </span>
                          {roles[0].current && (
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
                      </>
                    )}
                  </div>

                  <span className="project-year" style={{ flexShrink: 0 }}>
                    {item.period}
                  </span>
                </div>

                {hasMultipleRoles ? (
                  <div style={{ display: 'flex', flexDirection: 'column' }}>
                    {roles.map((roleItem, idx) => {
                      const isLast = idx === roles.length - 1;
                      return (
                        <div
                          key={`${roleItem.role}-${roleItem.period}`}
                          style={{
                            display: 'flex',
                            gap: '12px',
                          }}
                        >
                          <div
                            style={{
                              display: 'flex',
                              flexDirection: 'column',
                              alignItems: 'center',
                              flexShrink: 0,
                              width: '10px',
                            }}
                          >
                            <span
                              style={{
                                width: '8px',
                                height: '8px',
                                borderRadius: '50%',
                                marginTop: '6px',
                                backgroundColor: roleItem.current ? 'var(--accent)' : 'var(--border-strong)',
                                flexShrink: 0,
                              }}
                            />
                            {!isLast && (
                              <span
                                style={{
                                  width: '2px',
                                  flex: 1,
                                  minHeight: '18px',
                                  marginTop: '6px',
                                  marginBottom: '2px',
                                  backgroundColor: 'var(--border-strong)',
                                  borderRadius: '99px',
                                }}
                              />
                            )}
                          </div>

                          <div
                            style={{
                              flex: 1,
                              minWidth: 0,
                              display: 'flex',
                              flexDirection: 'column',
                              gap: '4px',
                              paddingBottom: isLast ? '0px' : '16px',
                            }}
                          >
                            <div
                              style={{
                                display: 'flex',
                                justifyContent: 'space-between',
                                alignItems: 'center',
                                gap: '10px',
                                flexWrap: 'wrap',
                              }}
                            >
                              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                                <span style={{ fontSize: '14px', fontWeight: '600', color: 'var(--text-primary)' }}>
                                  {roleItem.role}
                                </span>
                                {roleItem.current && (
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
                              <span style={{ fontSize: '12px', color: 'var(--text-tertiary)', flexShrink: 0 }}>
                                {roleItem.period}
                              </span>
                            </div>

                            {roleItem.description && (
                              <p style={{ fontSize: '13px', color: 'var(--text-secondary)', lineHeight: '1.6' }}>
                                {roleItem.description}
                              </p>
                            )}

                            {roleItem.skills && roleItem.skills.length > 0 && (
                              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginTop: '4px' }}>
                                {roleItem.skills.map((skill) => (
                                  <span key={skill} className="tag">{skill}</span>
                                ))}
                              </div>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                ) : (
                  <>
                    {roles[0].description && (
                      <p style={{ fontSize: '13px', color: 'var(--text-secondary)', lineHeight: '1.6' }}>
                        {roles[0].description}
                      </p>
                    )}

                    {roles[0].skills && roles[0].skills.length > 0 && (
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginTop: '2px' }}>
                        {roles[0].skills.map((skill) => (
                          <span key={skill} className="tag">{skill}</span>
                        ))}
                      </div>
                    )}
                  </>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
