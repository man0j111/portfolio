import React from 'react';
import { portfolioData } from '../data/portfolioData';
import { Briefcase, GraduationCap, Calendar, MapPin, CheckCircle2, Award } from 'lucide-react';

export default function Experience() {
  const { experience, education } = portfolioData;

  return (
    <section id="experience" className="section-padding" style={{ position: 'relative' }}>
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
          <div className="badge badge-purple" style={{ marginBottom: '0.75rem' }}>
            <Briefcase size={14} /> Journey & Timeline
          </div>
          <h2 className="section-title">
            Work Experience & <span className="text-gradient-cyan">Education</span>
          </h2>
          <p className="section-subtitle" style={{ margin: '0 auto' }}>
            Industry internship experience at Productize Tech paired with rigorous Computer Science Engineering academics at Amrita Vishwa Vidyapeetham.
          </p>
        </div>

        <div className="grid-2" style={{ gap: '2rem' }}>
          {/* Work Experience Column */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem' }}>
              <div
                style={{
                  width: '40px',
                  height: '40px',
                  borderRadius: '12px',
                  background: 'var(--accent-cyan-glow)',
                  color: 'var(--accent-cyan)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}
              >
                <Briefcase size={22} />
              </div>
              <h3 style={{ fontSize: '1.4rem', fontWeight: 700 }}>Industry Experience</h3>
            </div>

            {experience.map((exp, idx) => (
              <div key={idx} className="glass-card" style={{ padding: '1.75rem', position: 'relative' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '0.75rem' }}>
                  <div>
                    <h4 style={{ fontSize: '1.25rem', fontWeight: 700 }}>{exp.role}</h4>
                    <div style={{ fontSize: '1rem', color: 'var(--accent-cyan)', fontWeight: 600 }}>{exp.company}</div>
                  </div>
                  <div className="badge badge-code" style={{ fontSize: '0.8rem' }}>
                    <Calendar size={12} /> {exp.period}
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '1rem', fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '1.2rem' }}>
                  <span>📍 {exp.type}</span>
                  <span>⚡ 12+ Defects Resolved</span>
                </div>

                <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
                  {exp.highlights.map((h, i) => (
                    <li key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.6rem', fontSize: '0.925rem', color: 'var(--text-secondary)' }}>
                      <CheckCircle2 size={16} className="text-cyan-400" style={{ marginTop: '0.15rem', flexShrink: 0 }} />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Education Column */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem' }}>
              <div
                style={{
                  width: '40px',
                  height: '40px',
                  borderRadius: '12px',
                  background: 'var(--accent-purple-glow)',
                  color: 'var(--accent-purple)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}
              >
                <GraduationCap size={22} />
              </div>
              <h3 style={{ fontSize: '1.4rem', fontWeight: 700 }}>Academic Degree</h3>
            </div>

            {education.map((edu, idx) => (
              <div key={idx} className="glass-card" style={{ padding: '1.75rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '0.75rem' }}>
                  <div>
                    <h4 style={{ fontSize: '1.25rem', fontWeight: 700 }}>{edu.institution}</h4>
                    <div style={{ fontSize: '1rem', color: 'var(--accent-purple)', fontWeight: 600 }}>{edu.degree}</div>
                  </div>
                  <div className="badge badge-purple" style={{ fontSize: '0.8rem' }}>
                    <Calendar size={12} /> {edu.period}
                  </div>
                </div>

                <div style={{ fontSize: '0.875rem', color: 'var(--text-muted)', marginBottom: '1.2rem' }}>
                  📍 {edu.location}
                </div>

                <div style={{ fontSize: '0.9rem', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '0.6rem' }}>
                  Relevant Engineering Coursework:
                </div>
                <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                  {edu.coursework.map((course, i) => (
                    <span key={i} className="badge badge-code" style={{ fontSize: '0.775rem' }}>
                      {course}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
