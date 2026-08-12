import React from 'react';
import { portfolioData } from '../data/portfolioData';
import { X, Printer, Download, Mail, Phone, ExternalLink } from 'lucide-react';

export default function ResumeModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  const { personal, education, skills, experience, projects, publications, achievements } = portfolioData;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 100,
        background: 'rgba(0, 0, 0, 0.85)',
        backdropFilter: 'blur(8px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '1.5rem',
        overflowY: 'auto'
      }}
    >
      <div
        className="glass-panel"
        style={{
          width: '100%',
          maxWidth: '900px',
          maxHeight: '90vh',
          overflowY: 'auto',
          background: '#ffffff',
          color: '#1e293b',
          borderRadius: 'var(--radius-lg)',
          padding: '2.5rem',
          position: 'relative',
          boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)'
        }}
      >
        {/* Top Control Bar */}
        <div
          className="no-print"
          style={{
            display: 'flex',
            justify: 'space-between',
            alignItems: 'center',
            marginBottom: '2rem',
            paddingBottom: '1rem',
            borderBottom: '1px solid #e2e8f0'
          }}
        >
          <div style={{ fontWeight: 700, fontSize: '1.1rem', color: '#0f172a' }}>
            📄 Manoj S V — Official Resume Document
          </div>

          <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
            <button
              onClick={handlePrint}
              style={{
                background: '#0284c7',
                color: '#ffffff',
                border: 'none',
                padding: '0.55rem 1.1rem',
                borderRadius: '8px',
                fontWeight: 600,
                fontSize: '0.875rem',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '0.4rem'
              }}
            >
              <Printer size={16} /> Print / Save as PDF
            </button>

            <button
              onClick={onClose}
              style={{
                background: '#f1f5f9',
                color: '#475569',
                border: 'none',
                padding: '0.55rem',
                borderRadius: '8px',
                cursor: 'pointer'
              }}
            >
              <X size={20} />
            </button>
          </div>
        </div>

        {/* Print Printable Resume Template */}
        <div id="printable-resume">
          {/* Header */}
          <div style={{ textAlign: 'center', marginBottom: '1.5rem', paddingBottom: '1rem', borderBottom: '2px solid #0f172a' }}>
            <h1 style={{ fontSize: '2.2rem', fontWeight: 800, letterSpacing: '0.05em', color: '#0f172a', marginBottom: '0.2rem' }}>
              MANOJ S V
            </h1>
            <div style={{ fontSize: '0.925rem', color: '#475569', display: 'flex', justifyContent: 'center', gap: '1.5rem', flexWrap: 'wrap' }}>
              <span>📞 {personal.phone}</span>
              <span>✉️ {personal.email}</span>
              <span>🔗 LinkedIn</span>
              <span>🔗 GitHub</span>
            </div>
          </div>

          {/* Summary */}
          <div style={{ marginBottom: '1.25rem' }}>
            <h2 style={{ fontSize: '1.1rem', fontWeight: 800, color: '#0f172a', borderBottom: '1px solid #cbd5e1', paddingBottom: '0.2rem', marginBottom: '0.5rem', textTransform: 'uppercase' }}>
              Summary
            </h2>
            <p style={{ fontSize: '0.9rem', lineHeight: 1.5, color: '#334155' }}>
              {personal.summary}
            </p>
          </div>

          {/* Education */}
          <div style={{ marginBottom: '1.25rem' }}>
            <h2 style={{ fontSize: '1.1rem', fontWeight: 800, color: '#0f172a', borderBottom: '1px solid #cbd5e1', paddingBottom: '0.2rem', marginBottom: '0.5rem', textTransform: 'uppercase' }}>
              Education
            </h2>
            {education.map((edu, idx) => (
              <div key={idx}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700, fontSize: '0.95rem', color: '#0f172a' }}>
                  <span>{edu.institution}</span>
                  <span>{edu.period}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem', color: '#475569', marginBottom: '0.4rem' }}>
                  <span>{edu.degree}</span>
                  <span>{edu.location}</span>
                </div>
                <div style={{ fontSize: '0.85rem', color: '#334155' }}>
                  <strong>Relevant Coursework:</strong> {edu.coursework.join(', ')}
                </div>
              </div>
            ))}
          </div>

          {/* Technical Skills */}
          <div style={{ marginBottom: '1.25rem' }}>
            <h2 style={{ fontSize: '1.1rem', fontWeight: 800, color: '#0f172a', borderBottom: '1px solid #cbd5e1', paddingBottom: '0.2rem', marginBottom: '0.5rem', textTransform: 'uppercase' }}>
              Technical Skills
            </h2>
            <div style={{ display: 'grid', gridTemplateColumns: '160px 1fr', gap: '0.4rem', fontSize: '0.875rem', lineHeight: 1.5 }}>
              <strong>Programming Languages</strong>
              <span>{skills.programming.map((s) => s.name).join(', ')}</span>

              <strong>Software Development</strong>
              <span>{skills.softwareDev.map((s) => s.name).join(', ')}</span>

              <strong>Web Technologies</strong>
              <span>{skills.webTech.map((s) => s.name).join(', ')}</span>

              <strong>Database</strong>
              <span>{skills.database.map((s) => s.name).join(', ')}</span>

              <strong>Tools</strong>
              <span>{skills.tools.map((s) => s.name).join(', ')}</span>

              <strong>Machine Learning</strong>
              <span>{skills.machineLearning.map((s) => s.name).join(', ')}</span>
            </div>
          </div>

          {/* Experience */}
          <div style={{ marginBottom: '1.25rem' }}>
            <h2 style={{ fontSize: '1.1rem', fontWeight: 800, color: '#0f172a', borderBottom: '1px solid #cbd5e1', paddingBottom: '0.2rem', marginBottom: '0.5rem', textTransform: 'uppercase' }}>
              Experience
            </h2>
            {experience.map((exp, idx) => (
              <div key={idx}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700, fontSize: '0.95rem', color: '#0f172a' }}>
                  <span>{exp.role} — {exp.company} ({exp.type})</span>
                  <span>{exp.period}</span>
                </div>
                <ul style={{ paddingLeft: '1.2rem', marginTop: '0.4rem', fontSize: '0.875rem', color: '#334155', lineHeight: 1.5 }}>
                  {exp.highlights.map((h, i) => (
                    <li key={i}>{h}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Projects */}
          <div style={{ marginBottom: '1.25rem' }}>
            <h2 style={{ fontSize: '1.1rem', fontWeight: 800, color: '#0f172a', borderBottom: '1px solid #cbd5e1', paddingBottom: '0.2rem', marginBottom: '0.5rem', textTransform: 'uppercase' }}>
              Projects
            </h2>
            {projects.map((proj, idx) => (
              <div key={idx} style={{ marginBottom: '0.8rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700, fontSize: '0.95rem', color: '#0f172a' }}>
                  <span>{proj.title}</span>
                  <span>{proj.period}</span>
                </div>
                <ul style={{ paddingLeft: '1.2rem', marginTop: '0.3rem', fontSize: '0.875rem', color: '#334155', lineHeight: 1.45 }}>
                  {proj.bullets.map((b, i) => (
                    <li key={i}>{b}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Publications */}
          <div style={{ marginBottom: '1.25rem' }}>
            <h2 style={{ fontSize: '1.1rem', fontWeight: 800, color: '#0f172a', borderBottom: '1px solid #cbd5e1', paddingBottom: '0.2rem', marginBottom: '0.5rem', textTransform: 'uppercase' }}>
              Publications
            </h2>
            {publications.map((pub, idx) => (
              <div key={idx} style={{ fontSize: '0.875rem', color: '#334155' }}>
                <strong>{pub.title}</strong>
                <br />
                {pub.type}, <em>{pub.venue}</em>, {pub.publisher}
              </div>
            ))}
          </div>

          {/* Achievements */}
          <div>
            <h2 style={{ fontSize: '1.1rem', fontWeight: 800, color: '#0f172a', borderBottom: '1px solid #cbd5e1', paddingBottom: '0.2rem', marginBottom: '0.5rem', textTransform: 'uppercase' }}>
              Achievements & Leadership
            </h2>
            <ul style={{ paddingLeft: '1.2rem', fontSize: '0.875rem', color: '#334155', lineHeight: 1.5 }}>
              {achievements.map((item, idx) => (
                <li key={idx}>
                  <strong>{item.title}</strong>: {item.description}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <style>{`
        @media print {
          body * { visibility: hidden; }
          #printable-resume, #printable-resume * { visibility: visible; }
          #printable-resume { position: absolute; left: 0; top: 0; width: 100%; }
          .no-print { display: none !important; }
        }
      `}</style>
    </div>
  );
}
