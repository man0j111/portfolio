import React, { useState } from 'react';
import { portfolioData } from '../data/portfolioData';
import { Code, Database, Cpu, Wrench, Globe, Search, Terminal } from 'lucide-react';

export default function Skills() {
  const { skills } = portfolioData;
  const [activeTab, setActiveTab] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const allSkills = [
    ...skills.programming.map((s) => ({ ...s, cat: 'Languages', icon: <Code size={18} /> })),
    ...skills.webTech.map((s) => ({ ...s, cat: 'Web & APIs', icon: <Globe size={18} /> })),
    ...skills.machineLearning.map((s) => ({ ...s, cat: 'Machine Learning', icon: <Cpu size={18} /> })),
    ...skills.database.map((s) => ({ ...s, cat: 'Databases', icon: <Database size={18} /> })),
    ...skills.tools.map((s) => ({ ...s, cat: 'Tools', icon: <Wrench size={18} /> })),
    ...skills.softwareDev.map((s) => ({ ...s, cat: 'Software Engineering', icon: <Terminal size={18} /> }))
  ];

  const categories = [
    { id: 'all', label: 'All Skills' },
    { id: 'Languages', label: 'Languages' },
    { id: 'Machine Learning', label: 'ML & Explainable AI' },
    { id: 'Web & APIs', label: 'Web & REST APIs' },
    { id: 'Databases', label: 'Databases' },
    { id: 'Tools', label: 'Tools & DevOps' },
    { id: 'Software Engineering', label: 'Software Eng & SDLC' }
  ];

  const filteredSkills = allSkills.filter((skill) => {
    const matchesTab = activeTab === 'all' || skill.cat === activeTab;
    const matchesSearch = skill.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesTab && matchesSearch;
  });

  return (
    <section id="skills" className="section-padding" style={{ position: 'relative' }}>
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
          <div className="badge badge-purple" style={{ marginBottom: '0.75rem' }}>
            <Cpu size={14} /> Technical Competencies
          </div>
          <h2 className="section-title">
            Technical <span className="text-gradient-cyan">Skills Matrix</span>
          </h2>
          <p className="section-subtitle" style={{ margin: '0 auto' }}>
            Proficiencies across programming languages, machine learning frameworks, full-stack web technologies, databases, and software engineering methodologies.
          </p>
        </div>

        {/* Controls: Search & Category Tabs */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem', marginBottom: '3rem' }}>
          {/* Search bar */}
          <div style={{ position: 'relative', maxWidth: '450px', margin: '0 auto', width: '100%' }}>
            <Search
              size={18}
              style={{
                position: 'absolute',
                left: '1rem',
                top: '50%',
                transform: 'translateY(-50%)',
                color: 'var(--text-muted)'
              }}
            />
            <input
              type="text"
              placeholder="Search skills (e.g. Python, TensorFlow, React, MySQL)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={{
                width: '100%',
                padding: '0.75rem 1rem 0.75rem 2.8rem',
                borderRadius: 'var(--radius-full)',
                background: 'var(--bg-secondary)',
                border: '1px solid var(--border-color)',
                color: 'var(--text-primary)',
                fontSize: '0.925rem',
                outline: 'none',
                fontFamily: 'var(--font-sans)'
              }}
            />
          </div>

          {/* Filter Tabs */}
          <div
            className="skill-tabs-container"
            style={{
              display: 'flex',
              gap: '0.5rem',
              justifyContent: 'center',
              flexWrap: 'wrap'
            }}
          >
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveTab(cat.id)}
                className={`btn ${activeTab === cat.id ? 'btn-primary' : 'btn-secondary'}`}
                style={{
                  padding: '0.45rem 1rem',
                  fontSize: '0.85rem',
                  borderRadius: 'var(--radius-full)'
                }}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Skill Cards Grid */}
        <div className="grid-3">
          {filteredSkills.map((skill, idx) => (
            <div key={idx} className="glass-card" style={{ padding: '1.25rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.8rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                  <div
                    style={{
                      width: '32px',
                      height: '32px',
                      borderRadius: '8px',
                      background: 'var(--bg-tertiary)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: 'var(--accent-cyan)'
                    }}
                  >
                    {skill.icon}
                  </div>
                  <strong style={{ fontSize: '1rem' }}>{skill.name}</strong>
                </div>
                <span className="badge badge-code" style={{ fontSize: '0.75rem' }}>
                  {skill.cat}
                </span>
              </div>

              {/* Progress bar */}
              <div style={{ width: '100%', height: '6px', background: 'var(--bg-tertiary)', borderRadius: '3px', overflow: 'hidden' }}>
                <div
                  style={{
                    width: `${skill.level}%`,
                    height: '100%',
                    background: 'linear-gradient(90deg, var(--accent-cyan), var(--accent-purple))',
                    borderRadius: '3px',
                    transition: 'width 0.8s ease-in-out'
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
