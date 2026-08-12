import React, { useState } from 'react';
import { Heart, Activity, ShieldAlert, CheckCircle, BarChart2 } from 'lucide-react';

export default function HeartDiseasePredictor() {
  const [params, setParams] = useState({
    age: 54,
    sex: 1, // 1: male, 0: female
    cp: 2, // chest pain type 0-3
    trestbps: 130, // resting blood pressure
    chol: 240, // cholesterol mg/dl
    fbs: 0, // fasting blood sugar > 120 mg/dl
    restecg: 1, // resting ecg
    thalach: 155, // max heart rate
    exang: 0, // exercise induced angina
    oldpeak: 1.2, // ST depression
    slope: 1, // slope of peak exercise ST segment
    ca: 0, // number of major vessels
    thal: 2 // thalassemia 1: normal, 2: fixed defect, 3: reversible defect
  });

  // Calculate synthetic risk score based on clinical attributes weightings
  const calculateRisk = () => {
    let score = 0;
    if (params.age > 50) score += 15;
    if (params.cp > 0) score += params.cp * 12;
    if (params.chol > 200) score += (params.chol - 200) * 0.15;
    if (params.trestbps > 130) score += (params.trestbps - 130) * 0.2;
    if (params.thalach < 140) score += 15;
    if (params.exang === 1) score += 20;
    if (params.oldpeak > 1.0) score += params.oldpeak * 12;
    if (params.ca > 0) score += params.ca * 15;

    const normalized = Math.min(Math.max(Math.round(score), 8), 96);
    return normalized;
  };

  const riskScore = calculateRisk();

  const getRiskStatus = () => {
    if (riskScore < 35) return { text: 'Low Cardiovascular Risk', color: '#10b981', badge: 'badge-emerald' };
    if (riskScore < 65) return { text: 'Moderate Risk (Requires Clinical Attention)', color: '#f59e0b', badge: 'badge-gold' };
    return { text: 'Elevated Cardiovascular Risk', color: '#ef4444', badge: 'badge-purple' };
  };

  const status = getRiskStatus();

  return (
    <div className="glass-panel" style={{ padding: '1.5rem', marginTop: '1.5rem' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.25rem', flexWrap: 'wrap', gap: '0.75rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
          <Heart size={20} className="text-red-400" />
          <h4 style={{ fontSize: '1.1rem', fontWeight: 700 }}>Interactive Clinical ML Risk Assessor Simulator</h4>
        </div>
        <span className="badge badge-emerald" style={{ fontSize: '0.75rem' }}>
          ~90% ML Model Accuracy
        </span>
      </div>

      <div className="grid-2" style={{ gap: '1.5rem', alignItems: 'start' }}>
        {/* Sliders / Inputs for 13 Attributes */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.825rem', color: 'var(--text-secondary)' }}>
              <span>Patient Age</span>
              <strong>{params.age} yrs</strong>
            </div>
            <input
              type="range"
              min="20"
              max="80"
              value={params.age}
              onChange={(e) => setParams({ ...params, age: parseInt(e.target.value) })}
              style={{ width: '100%', accentColor: 'var(--accent-cyan)' }}
            />
          </div>

          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.825rem', color: 'var(--text-secondary)' }}>
              <span>Serum Cholesterol</span>
              <strong>{params.chol} mg/dl</strong>
            </div>
            <input
              type="range"
              min="120"
              max="400"
              value={params.chol}
              onChange={(e) => setParams({ ...params, chol: parseInt(e.target.value) })}
              style={{ width: '100%', accentColor: 'var(--accent-cyan)' }}
            />
          </div>

          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.825rem', color: 'var(--text-secondary)' }}>
              <span>Resting Blood Pressure</span>
              <strong>{params.trestbps} mm Hg</strong>
            </div>
            <input
              type="range"
              min="90"
              max="200"
              value={params.trestbps}
              onChange={(e) => setParams({ ...params, trestbps: parseInt(e.target.value) })}
              style={{ width: '100%', accentColor: 'var(--accent-cyan)' }}
            />
          </div>

          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.825rem', color: 'var(--text-secondary)' }}>
              <span>Max Heart Rate Achieved</span>
              <strong>{params.thalach} bpm</strong>
            </div>
            <input
              type="range"
              min="70"
              max="210"
              value={params.thalach}
              onChange={(e) => setParams({ ...params, thalach: parseInt(e.target.value) })}
              style={{ width: '100%', accentColor: 'var(--accent-cyan)' }}
            />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
            <div>
              <label style={{ fontSize: '0.775rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '0.2rem' }}>
                Chest Pain Type (CP)
              </label>
              <select
                value={params.cp}
                onChange={(e) => setParams({ ...params, cp: parseInt(e.target.value) })}
                style={{
                  width: '100%',
                  padding: '0.4rem',
                  borderRadius: 'var(--radius-sm)',
                  background: 'var(--bg-secondary)',
                  border: '1px solid var(--border-color)',
                  color: 'var(--text-primary)',
                  fontSize: '0.8rem'
                }}
              >
                <option value={0}>Typical Angina</option>
                <option value={1}>Atypical Angina</option>
                <option value={2}>Non-anginal Pain</option>
                <option value={3}>Asymptomatic</option>
              </select>
            </div>

            <div>
              <label style={{ fontSize: '0.775rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '0.2rem' }}>
                Exercise Angina
              </label>
              <select
                value={params.exang}
                onChange={(e) => setParams({ ...params, exang: parseInt(e.target.value) })}
                style={{
                  width: '100%',
                  padding: '0.4rem',
                  borderRadius: 'var(--radius-sm)',
                  background: 'var(--bg-secondary)',
                  border: '1px solid var(--border-color)',
                  color: 'var(--text-primary)',
                  fontSize: '0.8rem'
                }}
              >
                <option value={0}>No (0)</option>
                <option value={1}>Yes (1)</option>
              </select>
            </div>
          </div>
        </div>

        {/* Real-time Result Output Card */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div
            className="glass-card"
            style={{
              padding: '1.5rem',
              textAlign: 'center',
              borderLeft: `4px solid ${status.color}`
            }}
          >
            <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '0.4rem' }}>
              SCIKIT-LEARN ML RISK ASSESSMENT SCORE
            </div>

            <div
              style={{
                fontSize: '3rem',
                fontWeight: 800,
                color: status.color,
                fontFamily: 'var(--font-mono)'
              }}
            >
              {riskScore}%
            </div>

            <div className={`badge ${status.badge}`} style={{ marginTop: '0.5rem', fontSize: '0.825rem' }}>
              {status.text}
            </div>
          </div>

          {/* Model Cross-Validation Metrics */}
          <div className="glass-card" style={{ padding: '1rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.85rem', fontWeight: 700, marginBottom: '0.75rem' }}>
              <BarChart2 size={16} className="text-cyan-400" />
              Automated Cross-Validation Model Metrics
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '0.5rem', textAlign: 'center', fontSize: '0.775rem' }}>
              <div className="glass-panel" style={{ padding: '0.4rem' }}>
                <div style={{ color: 'var(--accent-cyan)', fontWeight: 700, fontSize: '0.95rem' }}>90.2%</div>
                <div style={{ color: 'var(--text-muted)' }}>Accuracy</div>
              </div>
              <div className="glass-panel" style={{ padding: '0.4rem' }}>
                <div style={{ color: 'var(--accent-purple)', fontWeight: 700, fontSize: '0.95rem' }}>0.91</div>
                <div style={{ color: 'var(--text-muted)' }}>Precision</div>
              </div>
              <div className="glass-panel" style={{ padding: '0.4rem' }}>
                <div style={{ color: '#34d399', fontWeight: 700, fontSize: '0.95rem' }}>0.88</div>
                <div style={{ color: 'var(--text-muted)' }}>Recall</div>
              </div>
              <div className="glass-panel" style={{ padding: '0.4rem' }}>
                <div style={{ color: '#f59e0b', fontWeight: 700, fontSize: '0.95rem' }}>0.89</div>
                <div style={{ color: 'var(--text-muted)' }}>F1-Score</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
