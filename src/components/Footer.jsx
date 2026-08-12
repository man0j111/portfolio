import React from 'react';
import { portfolioData } from '../data/portfolioData';
import { ArrowUp, Terminal, Heart } from 'lucide-react';

export default function Footer() {
  const { personal } = portfolioData;

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer
      style={{
        borderTop: '1px solid var(--border-color)',
        background: 'var(--bg-secondary)',
        padding: '3rem 0 2rem',
        position: 'relative'
      }}
    >
      <div className="container">
        <div
          style={{
            display: 'flex',
            justify: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '1.5rem',
            marginBottom: '2rem'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', fontWeight: 800, fontFamily: 'var(--font-mono)' }}>
            <Terminal size={20} className="text-cyan-400" />
            <span>MANOJ S V</span>
          </div>

          <div style={{ display: 'flex', gap: '1.5rem', fontSize: '0.9rem' }}>
            <a href="#about" style={{ color: 'var(--text-secondary)', textDecoration: 'none' }}>About</a>
            <a href="#skills" style={{ color: 'var(--text-secondary)', textDecoration: 'none' }}>Skills</a>
            <a href="#experience" style={{ color: 'var(--text-secondary)', textDecoration: 'none' }}>Experience</a>
            <a href="#projects" style={{ color: 'var(--text-secondary)', textDecoration: 'none' }}>Projects</a>
            <a href="#publications" style={{ color: 'var(--text-secondary)', textDecoration: 'none' }}>Research</a>
            <a href="#contact" style={{ color: 'var(--text-secondary)', textDecoration: 'none' }}>Contact</a>
          </div>

          <button
            onClick={scrollToTop}
            className="btn btn-secondary"
            style={{ padding: '0.5rem 0.9rem', fontSize: '0.825rem' }}
          >
            <ArrowUp size={16} /> Back to Top
          </button>
        </div>

        <div
          style={{
            textAlign: 'center',
            fontSize: '0.85rem',
            color: 'var(--text-muted)',
            paddingTop: '1.5rem',
            borderTop: '1px solid var(--border-color)'
          }}
        >
          © Manoj S V — Computer Science Engineer (Class of 2025). Built with React & Modern Web Technologies.
        </div>
      </div>
    </footer>
  );
}
