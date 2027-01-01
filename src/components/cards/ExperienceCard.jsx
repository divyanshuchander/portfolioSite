// src/components/cards/ExperienceCard.jsx
import { experience } from '../../data/portfolio';

const BriefcaseIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect width="20" height="14" x="2" y="7" rx="2" ry="2" />
    <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
  </svg>
);

export function ExperienceList() {
  return (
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
            className="experience-panel"
            style={{ flexDirection: 'column', gap: '14px' }}
          >
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                gap: '12px',
                width: '100%',
                flexWrap: 'wrap',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', minWidth: 0 }}>
                {item.logo ? (
                  <div
                    style={{
                      height: '32px',
                      padding: '0 10px',
                      borderRadius: '8px',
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
                      style={{ height: '13px', width: 'auto', display: 'block' }}
                    />
                  </div>
                ) : (
                  <div
                    style={{
                      width: '32px',
                      height: '32px',
                      borderRadius: '8px',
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

                <div>
                  {hasMultipleRoles ? (
                    <h3 className="card-heading-md">
                      {item.company}
                    </h3>
                  ) : (
                    <>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                        <h3 className="card-heading-md experience-role-current">
                          {roles[0].role}
                        </h3>
                        {roles[0].current && (
                          <span className="status-pill">
                            <span className="status-pill-dot" aria-hidden="true" />
                            Current
                          </span>
                        )}
                      </div>
                      <div style={{ fontSize: 'var(--text-ui)', fontWeight: 'var(--weight-medium)', color: 'var(--text-secondary)', marginTop: '2px' }}>
                        {item.company}
                      </div>
                    </>
                  )}
                </div>
              </div>

              <span className="project-year" style={{ flexShrink: 0 }}>
                {item.period}
              </span>
            </div>

            <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: hasMultipleRoles ? '12px' : '6px' }}>

              {hasMultipleRoles ? (
                <div style={{ display: 'flex', flexDirection: 'column' }}>
                  {roles.map((roleItem, idx) => {
                    const isLast = idx === roles.length - 1;
                    return (
                      <div
                        key={`${roleItem.role}-${roleItem.period}`}
                        style={{ display: 'flex', gap: '12px' }}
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
                              width: roleItem.current ? '9px' : '7px',
                              height: roleItem.current ? '9px' : '7px',
                              borderRadius: '50%',
                              marginTop: '6px',
                              backgroundColor: roleItem.current ? 'var(--accent)' : 'var(--border-strong)',
                              boxShadow: roleItem.current ? '0 0 0 3px var(--accent-soft)' : 'none',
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
                            paddingBottom: isLast ? '0px' : '14px',
                          }}
                        >
                          <div
                            style={{
                              display: 'flex',
                              justifyContent: 'space-between',
                              alignItems: 'center',
                              gap: '8px',
                              flexWrap: 'wrap',
                            }}
                          >
                            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                              <span className={roleItem.current ? 'card-heading-sm experience-role-current' : 'card-heading-sm'}>
                                {roleItem.role}
                              </span>
                              {roleItem.current && (
                                <span className="status-pill">
                                  <span className="status-pill-dot" aria-hidden="true" />
                                  Current
                                </span>
                              )}
                            </div>
                            <span className="meta-date" style={{ flexShrink: 0 }}>
                              {roleItem.period}
                            </span>
                          </div>

                          {roleItem.description && (
                            <p className="card-body">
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
                    <p className="card-body">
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
  );
}

export default function ExperienceCard() {
  return (
    <div
      className="bento-card col-span-12 animate-fade-up"
      style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}
    >
      <div className="section-label" style={{ marginBottom: '0px' }}>Experience</div>
      <ExperienceList />
    </div>
  );
}
