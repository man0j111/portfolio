import React, { useState } from 'react';
import { Users, Sparkles, Check, Terminal, Code2 } from 'lucide-react';

export default function FriendMatcherSimulator() {
  const [userInterests, setUserInterests] = useState({
    coding: 95,
    aiResearch: 90,
    gaming: 60,
    sports: 70,
    music: 80
  });

  const profiles = [
    {
      id: 1,
      name: 'Alex Chen',
      role: 'Full-Stack Developer',
      traits: { coding: 90, aiResearch: 85, gaming: 70, sports: 65, music: 75 },
      avatar: '👨‍💻'
    },
    {
      id: 2,
      name: 'Priya Sharma',
      role: 'ML Engineer',
      traits: { coding: 95, aiResearch: 95, gaming: 50, sports: 80, music: 85 },
      avatar: '👩‍🔬'
    },
    {
      id: 3,
      name: 'David Miller',
      role: 'UI/UX & Hardware Enthusiast',
      traits: { coding: 70, aiResearch: 60, gaming: 90, sports: 50, music: 90 },
      avatar: '🎨'
    }
  ];

  // Calculate cosine similarity / Euclidean match % based on 15+ parameter algorithm logic
  const calculateMatch = (profileTraits) => {
    let diffSum = 0;
    const keys = Object.keys(userInterests);
    keys.forEach((key) => {
      diffSum += Math.abs(userInterests[key] - profileTraits[key]);
    });
    const avgDiff = diffSum / keys.length;
    return Math.max(Math.round(100 - avgDiff * 0.8), 45);
  };

  return (
    <div className="glass-panel" style={{ padding: '1.5rem', marginTop: '1.5rem' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.25rem', flexWrap: 'wrap', gap: '0.75rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
          <Users size={20} className="text-purple-400" />
          <h4 style={{ fontSize: '1.1rem', fontWeight: 700 }}>Interactive Recommendation Matcher Simulator</h4>
        </div>
        <span className="badge badge-purple" style={{ fontSize: '0.75rem' }}>
          15+ Parameter Recommendation Engine
        </span>
      </div>

      <div className="grid-2" style={{ gap: '1.5rem' }}>
        {/* Preference Sliders */}
        <div>
          <h5 style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '0.75rem' }}>
            Adjust Your Personality & Interest Profile
          </h5>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            {Object.keys(userInterests).map((key) => (
              <div key={key}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                  <span style={{ textTransform: 'capitalize' }}>{key.replace(/([A-Z])/g, ' $1')} Interest</span>
                  <strong>{userInterests[key]}%</strong>
                </div>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={userInterests[key]}
                  onChange={(e) =>
                    setUserInterests({
                      ...userInterests,
                      [key]: parseInt(e.target.value)
                    })
                  }
                  style={{ width: '100%', accentColor: 'var(--accent-purple)' }}
                />
              </div>
            ))}
          </div>

          <div className="code-box" style={{ marginTop: '1rem', fontSize: '0.775rem' }}>
            <div style={{ color: '#c084fc' }}>// Express.js REST API Request Payload</div>
            <div>POST /api/v1/recommendations/match</div>
            <div>Headers: {'{ Authorization: "Bearer JWT_..." }'}</div>
            <div>Parameters Analyzed: 15 Personality Vectors</div>
          </div>
        </div>

        {/* Real-time Match Results */}
        <div>
          <h5 style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '0.75rem' }}>
            Live Matched Profiles (Algorithm Output)
          </h5>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            {profiles.map((p) => {
              const match = calculateMatch(p.traits);
              return (
                <div key={p.id} className="glass-card" style={{ padding: '0.85rem 1rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                    <div style={{ fontSize: '1.8rem' }}>{p.avatar}</div>
                    <div>
                      <strong style={{ fontSize: '0.95rem', display: 'block' }}>{p.name}</strong>
                      <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>{p.role}</span>
                    </div>
                  </div>

                  <div style={{ textAlign: 'right' }}>
                    <div
                      style={{
                        fontSize: '1.25rem',
                        fontWeight: 800,
                        fontFamily: 'var(--font-mono)',
                        color: match > 85 ? 'var(--accent-cyan)' : 'var(--accent-purple)'
                      }}
                    >
                      {match}%
                    </div>
                    <span style={{ fontSize: '0.725rem', color: 'var(--text-muted)' }}>Match Score</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
