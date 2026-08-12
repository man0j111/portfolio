import React, { useState } from 'react';
import { portfolioData } from '../data/portfolioData';
import { BookOpen, Copy, Check, ExternalLink, FileText, Sparkles } from 'lucide-react';

export default function Publications() {
  const { publications } = portfolioData;
  const [copied, setCopied] = useState(false);
  const [showAbstract, setShowAbstract] = useState(false);

  const pub = publications[0];

  const handleCopyBibtex = () => {
    navigator.clipboard.writeText(pub.bibtex);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <section id="publications" className="section-padding" style={{ position: 'relative' }}>
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <div className="badge badge-purple" style={{ marginBottom: '0.75rem' }}>
            <BookOpen size={14} /> Academic Publications
          </div>
          <h2 className="section-title">
            Research & <span className="text-gradient-purple">Springer Publication</span>
          </h2>
          <p className="section-subtitle" style={{ margin: '0 auto' }}>
            Peer-reviewed research published in Springer Nature on Explainable AI (XAI) and White Box Deep Learning models.
          </p>
        </div>

        {/* Publication Feature Box */}
        <div
          className="glass-panel"
          style={{
            padding: '2.5rem',
            position: 'relative',
            borderLeft: '4px solid var(--accent-purple)',
            overflow: 'hidden'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem', flexWrap: 'wrap' }}>
            <span className="badge badge-purple" style={{ fontSize: '0.825rem' }}>
              <BookOpen size={14} /> Springer Nature (2024)
            </span>
            <span className="badge badge-cyan" style={{ fontSize: '0.825rem' }}>
              {pub.type}
            </span>
            <span className="badge badge-code" style={{ fontSize: '0.825rem' }}>
              IJCACI 2024 • Volume 2
            </span>
          </div>

          <h3 style={{ fontSize: '1.75rem', fontWeight: 800, lineHeight: 1.3, marginBottom: '1rem' }}>
            {pub.title}
          </h3>

          <div style={{ fontSize: '1.05rem', color: 'var(--text-secondary)', marginBottom: '1.5rem', fontStyle: 'italic' }}>
            {pub.venue} — <strong>{pub.publisher}</strong>
          </div>

          <p style={{ color: 'var(--text-secondary)', fontSize: '1rem', lineHeight: 1.7, marginBottom: '1.75rem' }}>
            {pub.abstract}
          </p>

          {/* Action buttons */}
          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', alignItems: 'center' }}>
            <button onClick={handleCopyBibtex} className="btn btn-secondary" style={{ fontSize: '0.875rem' }}>
              {copied ? <Check size={16} className="text-emerald-400" /> : <Copy size={16} />}
              {copied ? 'BibTeX Copied!' : 'Copy BibTeX Citation'}
            </button>

            <button onClick={() => setShowAbstract(!showAbstract)} className="btn btn-outline" style={{ fontSize: '0.875rem' }}>
              <FileText size={16} /> {showAbstract ? 'Hide BibTeX Code' : 'View BibTeX Code'}
            </button>
          </div>

          {/* BibTeX Code View */}
          {showAbstract && (
            <div style={{ marginTop: '1.5rem', animation: 'fadeIn 0.3s ease' }}>
              <div className="code-box" style={{ fontSize: '0.825rem', whiteSpace: 'pre-wrap' }}>
                {pub.bibtex}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
