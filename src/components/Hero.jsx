import React, { useState, useEffect } from 'react';
import { portfolioData } from '../data/portfolioData';
import { ArrowRight, FileText, Award, BookOpen, Brain, Code, CheckCircle, Sparkles, Send, FolderGit2 } from 'lucide-react';

export default function Hero({ onOpenResume }) {
  const { personal, stats } = portfolioData;

  const roles = [
    'Machine Learning Engineer',
    'Full-Stack Web Developer (MERN)',
    'Explainable AI (XAI) Researcher',
    'Springer Published Author (2024)',
    'Gold Medalist & Code Father Winner'
  ];

  const [roleIndex, setRoleIndex] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentRole = roles[roleIndex];
    const typingSpeed = isDeleting ? 40 : 80;

    const timeout = setTimeout(() => {
      if (!isDeleting && displayText === currentRole) {
        setTimeout(() => setIsDeleting(true), 2000);
      } else if (isDeleting && displayText === '') {
        setIsDeleting(false);
        setRoleIndex((prev) => (prev + 1) % roles.length);
      } else {
        setDisplayText(
          isDeleting
            ? currentRole.substring(0, displayText.length - 1)
            : currentRole.substring(0, displayText.length + 1)
        );
      }
    }, typingSpeed);

    return () => clearTimeout(timeout);
  }, [displayText, isDeleting, roleIndex]);

  return (
    <section id="about" className="section-padding" style={{ paddingTop: '8.5rem', position: 'relative' }}>
      {/* Background glow Orbs */}
      <div className="glow-spot glow-cyan" style={{ top: '10%', left: '5%', width: '400px', height: '400px' }} />
      <div className="glow-spot glow-purple" style={{ top: '30%', right: '5%', width: '450px', height: '450px' }} />

      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        {/* Top availability badge */}
        <div style={{ marginBottom: '1.5rem', display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
          <div className="badge badge-cyan">
            <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'var(--accent-cyan)', animation: 'pulse 1.5s infinite' }} />
            Available for Software & ML Engineer Roles (Class of 2025)
          </div>
          <div className="badge badge-purple">
            <BookOpen size={14} /> Springer Nature Published (2024)
          </div>
        </div>

        {/* Main Headline Grid */}
        <div className="grid-2" style={{ alignItems: 'center', marginBottom: '1rem' }}>
          <div>
            <h1
              style={{
                fontSize: 'clamp(2.5rem, 5vw, 3.8rem)',
                fontWeight: 800,
                lineHeight: 1.15,
                letterSpacing: '-0.03em',
                marginBottom: '1rem'
              }}
            >
              Hi, I'm <span className="text-gradient-cyan">{personal.name}</span>
            </h1>

            <div
              style={{
                fontSize: 'clamp(1.2rem, 2.5vw, 1.7rem)',
                fontWeight: 700,
                color: 'var(--text-secondary)',
                marginBottom: '1.5rem',
                minHeight: '2.5rem',
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                fontFamily: 'var(--font-mono)'
              }}
            >
              <span style={{ color: 'var(--accent-purple)' }}>&gt;</span>
              <span className="text-gradient-purple">{displayText}</span>
              <span style={{ width: '3px', height: '1.4em', background: 'var(--accent-cyan)', display: 'inline-block', animation: 'pulse 0.8s infinite' }} />
            </div>

            <p style={{ color: 'var(--text-secondary)', fontSize: '1.05rem', lineHeight: 1.7, marginBottom: '2rem' }}>
              Computer Science graduate from <strong style={{ color: 'var(--text-primary)' }}>Amrita Vishwa Vidyapeetham</strong> specializing in <strong style={{ color: 'var(--accent-cyan)' }}>Machine Learning, Explainable AI (Grad-CAM, LIME)</strong>, and <strong style={{ color: 'var(--accent-purple)' }}>Full-Stack MERN Engineering</strong>. Proven track record with a published book chapter in Springer Nature and 1st place technical awards.
            </p>

            {/* Action Buttons */}
            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', marginBottom: '2.5rem' }}>
              <a href="#projects" className="btn btn-primary">
                <FolderGit2 size={18} /> Featured Projects <ArrowRight size={16} />
              </a>
              <button onClick={onOpenResume} className="btn btn-secondary">
                <FileText size={18} /> Resume PDF
              </button>
              <a href="#contact" className="btn btn-outline">
                <Send size={18} /> Contact Me
              </a>
            </div>

            {/* Quick Contact Line */}
            <div style={{ display: 'flex', gap: '1.5rem', flexWrap: 'wrap', fontSize: '0.9rem', color: 'var(--text-muted)' }}>
              <span>📧 {personal.email}</span>
              <span>📞 +91 {personal.phone}</span>
              <span>📍 {personal.university}</span>
            </div>
          </div>

          {/* Interactive Feature Card / Profile Highlight */}
          <div>
            <div className="glass-panel" style={{ padding: '2rem', position: 'relative', overflow: 'hidden' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
                <div
                  style={{
                    width: '56px',
                    height: '56px',
                    borderRadius: '16px',
                    background: 'linear-gradient(135deg, var(--accent-cyan), var(--accent-purple))',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '1.8rem'
                  }}
                >
                  ⚡
                </div>
                <div>
                  <h3 style={{ fontSize: '1.25rem', fontWeight: 700 }}>Engineering Highlights</h3>
                  <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>B.Tech CSE '25 • AI & Full-Stack</p>
                </div>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <div className="glass-card" style={{ padding: '1rem', display: 'flex', alignItems: 'flex-start', gap: '0.75rem' }}>
                  <Brain size={22} className="text-cyan-400" style={{ marginTop: '0.2rem', flexShrink: 0 }} />
                  <div>
                    <strong style={{ fontSize: '0.95rem', display: 'block' }}>Explainable AI & Deep Learning</strong>
                    <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>1,000+ Grad-CAM/LIME visual explanations generated across 20+ CNN layers.</span>
                  </div>
                </div>

                <div className="glass-card" style={{ padding: '1rem', display: 'flex', alignItems: 'flex-start', gap: '0.75rem' }}>
                  <Code size={22} className="text-purple-400" style={{ marginTop: '0.2rem', flexShrink: 0 }} />
                  <div>
                    <strong style={{ fontSize: '0.95rem', display: 'block' }}>Full-Stack MERN & REST APIs</strong>
                    <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>10+ production REST APIs & recommendation algorithms with 15+ parameters.</span>
                  </div>
                </div>

                <div className="glass-card" style={{ padding: '1rem', display: 'flex', alignItems: 'flex-start', gap: '0.75rem' }}>
                  <Award size={22} className="text-amber-400" style={{ marginTop: '0.2rem', flexShrink: 0 }} />
                  <div>
                    <strong style={{ fontSize: '0.95rem', display: 'block' }}>NCC Gold Medalist & Code Father Winner</strong>
                    <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Represented Tamil Nadu state team & secured 1st place in coding, hardware & UI.</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>


      </div>
    </section>
  );
}
