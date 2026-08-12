import React from 'react';
import { portfolioData } from '../data/portfolioData';
import { Trophy, Award, Shield, Target, Star } from 'lucide-react';

export default function Achievements() {
  const { achievements } = portfolioData;

  return (
    <section id="achievements" className="section-padding" style={{ position: 'relative' }}>
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
          <div className="badge badge-gold" style={{ marginBottom: '0.75rem' }}>
            <Trophy size={14} /> Honors & Distinctions
          </div>
          <h2 className="section-title">
            Achievements & <span className="text-gradient-gold">Leadership</span>
          </h2>
          <p className="section-subtitle" style={{ margin: '0 auto' }}>
            National and state-level recognitions demonstrating technical problem solving, hardware integration, and high-discipline leadership.
          </p>
        </div>

        <div className="grid-2" style={{ gap: '2rem' }}>
          {achievements.map((item, idx) => (
            <div
              key={idx}
              className="glass-card achievement-card"
              style={{
                padding: '2rem',
                position: 'relative',
                display: 'flex',
                gap: '1.25rem',
                alignItems: 'flex-start'
              }}
            >
              <div
                style={{
                  width: '56px',
                  height: '56px',
                  borderRadius: '16px',
                  background: idx === 0 ? 'rgba(245, 158, 11, 0.15)' : 'rgba(16, 185, 129, 0.15)',
                  border: idx === 0 ? '1px solid rgba(245, 158, 11, 0.3)' : '1px solid rgba(16, 185, 129, 0.3)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '2rem',
                  flexShrink: 0
                }}
              >
                {item.icon}
              </div>

              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.4rem' }}>
                  <span className={idx === 0 ? 'badge badge-gold' : 'badge badge-emerald'} style={{ fontSize: '0.775rem' }}>
                    {item.category}
                  </span>
                </div>
                <h3 style={{ fontSize: '1.3rem', fontWeight: 800, marginBottom: '0.6rem' }}>{item.title}</h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: 1.6 }}>{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
