import React from 'react';
import { portfolioData } from '../data/portfolioData';
import { Code, Calendar, FolderGit2 } from 'lucide-react';

export default function Projects() {
  const { projects } = portfolioData;

  return (
    <section id="projects" className="section-padding" style={{ position: 'relative' }}>
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <div className="badge badge-cyan" style={{ marginBottom: '0.75rem' }}>
            <FolderGit2 size={14} /> Technical Portfolio
          </div>
          <h2 className="section-title">
            Featured <span className="text-gradient-cyan">Projects & Research</span>
          </h2>
          <p className="section-subtitle" style={{ margin: '0 auto' }}>
            Detailed breakdown of deep learning interpretability research, healthcare machine learning diagnostic systems, and full-stack MERN web applications.
          </p>
        </div>

        {/* Project Cards Stack */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          {projects.map((proj) => (
            <div key={proj.id} className="glass-card" style={{ padding: '2rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1rem', marginBottom: '1rem' }}>
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.4rem' }}>
                    <span className="badge badge-purple" style={{ fontSize: '0.775rem' }}>
                      {proj.type}
                    </span>
                    <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>
                      <Calendar size={12} style={{ display: 'inline', marginRight: '4px' }} />
                      {proj.period}
                    </span>
                  </div>
                  <h3 style={{ fontSize: '1.6rem', fontWeight: 800 }}>{proj.title}</h3>
                </div>
              </div>

              <p style={{ color: 'var(--text-secondary)', fontSize: '1.025rem', lineHeight: 1.6, marginBottom: '1.25rem' }}>
                {proj.summary}
              </p>

              {/* Bullet points */}
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.65rem', marginBottom: '1.5rem' }}>
                {proj.bullets.map((bullet, idx) => (
                  <li key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.6rem', fontSize: '0.925rem', color: 'var(--text-secondary)' }}>
                    <span style={{ color: 'var(--accent-cyan)', fontWeight: 'bold', marginTop: '0.1rem' }}>▹</span>
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>

              {/* Tech stack badges */}
              <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                {proj.tags.map((tag, idx) => (
                  <span key={idx} className="badge badge-code" style={{ fontSize: '0.775rem' }}>
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
