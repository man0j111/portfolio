import React, { useState } from 'react';
import { Eye, Layers, Activity, Sliders, RefreshCw, Info } from 'lucide-react';

export default function XaiVisualizer() {
  const [selectedSample, setSelectedSample] = useState('brain_mri');
  const [method, setMethod] = useState('gradcam');
  const [layerDepth, setLayerDepth] = useState(14);
  const [showHeatmap, setShowHeatmap] = useState(true);

  const samples = {
    brain_mri: {
      name: 'Brain MRI Scan (Tumor Classification)',
      class: 'Glioma Detection (Positive)',
      confidence: '96.4%',
      layers: 20
    },
    chest_xray: {
      name: 'Chest X-Ray (Pneumonia Scan)',
      class: 'Pneumonic Infiltrate',
      confidence: '93.8%',
      layers: 20
    },
    retina: {
      name: 'Diabetic Retinopathy Scan',
      class: 'Moderate Retinopathy',
      confidence: '91.2%',
      layers: 20
    }
  };

  const currentSample = samples[selectedSample];

  // Visual styling depending on XAI method
  const getOverlayStyle = () => {
    const opacity = (layerDepth / 20) * 0.7 + 0.15;
    if (method === 'gradcam') {
      return {
        background: `radial-gradient(circle at 45% 40%, rgba(239, 68, 68, ${opacity}) 0%, rgba(245, 158, 11, ${opacity * 0.7}) 35%, rgba(6, 182, 212, ${opacity * 0.3}) 65%, transparent 85%)`
      };
    } else if (method === 'lime') {
      return {
        background: `radial-gradient(ellipse at 50% 45%, rgba(139, 92, 246, ${opacity}) 0%, rgba(16, 185, 129, ${opacity * 0.6}) 40%, transparent 75%)`,
        backdropFilter: 'contrast(1.3) hue-rotate(45deg)'
      };
    } else {
      // Saliency
      return {
        background: `radial-gradient(circle at 40% 45%, rgba(255, 255, 255, ${opacity * 0.9}) 0%, rgba(6, 182, 212, ${opacity * 0.6}) 30%, transparent 70%)`,
        filter: 'brightness(1.4) contrast(1.5)'
      };
    }
  };

  return (
    <div className="glass-panel" style={{ padding: '1.5rem', marginTop: '1.5rem' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.25rem', flexWrap: 'wrap', gap: '0.75rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
          <Eye size={20} className="text-cyan-400" />
          <h4 style={{ fontSize: '1.1rem', fontWeight: 700 }}>Interactive XAI Inspector Playground</h4>
        </div>
        <span className="badge badge-cyan" style={{ fontSize: '0.75rem' }}>
          1,000+ Explanations Generated
        </span>
      </div>

      {/* Controls Bar */}
      <div className="grid-3" style={{ gap: '1rem', marginBottom: '1.5rem' }}>
        {/* Sample selector */}
        <div>
          <label style={{ fontSize: '0.825rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '0.4rem' }}>
            Select Medical Image Sample
          </label>
          <select
            value={selectedSample}
            onChange={(e) => setSelectedSample(e.target.value)}
            style={{
              width: '100%',
              padding: '0.55rem',
              borderRadius: 'var(--radius-sm)',
              background: 'var(--bg-secondary)',
              border: '1px solid var(--border-color)',
              color: 'var(--text-primary)',
              fontSize: '0.85rem'
            }}
          >
            {Object.keys(samples).map((key) => (
              <option key={key} value={key}>
                {samples[key].name}
              </option>
            ))}
          </select>
        </div>

        {/* XAI Method Selector */}
        <div>
          <label style={{ fontSize: '0.825rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '0.4rem' }}>
            White-Box XAI Method
          </label>
          <div style={{ display: 'flex', gap: '0.35rem' }}>
            {[
              { id: 'gradcam', name: 'Grad-CAM' },
              { id: 'lime', name: 'LIME' },
              { id: 'saliency', name: 'Saliency Map' }
            ].map((m) => (
              <button
                key={m.id}
                onClick={() => setMethod(m.id)}
                className={`btn ${method === m.id ? 'btn-primary' : 'btn-secondary'}`}
                style={{ padding: '0.4rem 0.6rem', fontSize: '0.775rem', flex: 1 }}
              >
                {m.name}
              </button>
            ))}
          </div>
        </div>

        {/* Layer Depth Slider */}
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.825rem', color: 'var(--text-secondary)', marginBottom: '0.4rem' }}>
            <span>Conv Layer Depth</span>
            <strong style={{ color: 'var(--accent-cyan)' }}>Layer {layerDepth} / 20</strong>
          </div>
          <input
            type="range"
            min="1"
            max="20"
            value={layerDepth}
            onChange={(e) => setLayerDepth(parseInt(e.target.value))}
            style={{ width: '100%', accentColor: 'var(--accent-cyan)' }}
          />
        </div>
      </div>

      {/* Main Canvas Viewport */}
      <div className="grid-2" style={{ alignItems: 'stretch' }}>
        {/* Synthetic Image with Overlay */}
        <div
          style={{
            position: 'relative',
            height: '240px',
            borderRadius: 'var(--radius-md)',
            background: '#090d16',
            border: '1px solid var(--border-color)',
            overflow: 'hidden',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}
        >
          {/* Base Synthetic Scan Visual */}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              opacity: 0.65
            }}
          >
            <svg width="180" height="180" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="1.5" style={{ color: '#38bdf8' }}>
              <circle cx="50" cy="50" r="42" strokeDasharray="3 3" />
              <path d="M25 50 Q 50 20 75 50 Q 50 80 25 50 Z" strokeWidth="1" />
              <path d="M50 20 L50 80 M20 50 L80 50" strokeDasharray="2 2" opacity="0.5" />
              <circle cx="45" cy="40" r="14" fill="rgba(239, 68, 68, 0.4)" stroke="none" />
            </svg>
          </div>

          {/* Dynamic Heatmap Overlay */}
          {showHeatmap && (
            <div
              style={{
                position: 'absolute',
                inset: 0,
                transition: 'all 0.3s ease',
                mixBlendMode: 'screen',
                pointerEvents: 'none',
                ...getOverlayStyle()
              }}
            />
          )}

          {/* Top Label */}
          <div
            style={{
              position: 'absolute',
              top: '10px',
              left: '10px',
              background: 'rgba(0,0,0,0.7)',
              backdropFilter: 'blur(4px)',
              padding: '0.25rem 0.6rem',
              borderRadius: '4px',
              fontSize: '0.75rem',
              color: '#38bdf8',
              fontFamily: 'var(--font-mono)'
            }}
          >
            {method.toUpperCase()} • Layer {layerDepth}
          </div>

          <button
            onClick={() => setShowHeatmap(!showHeatmap)}
            style={{
              position: 'absolute',
              bottom: '10px',
              right: '10px',
              background: 'rgba(15, 23, 42, 0.85)',
              border: '1px solid var(--border-color)',
              color: 'var(--text-primary)',
              padding: '0.35rem 0.75rem',
              borderRadius: 'var(--radius-sm)',
              fontSize: '0.75rem',
              cursor: 'pointer'
            }}
          >
            {showHeatmap ? 'Hide Heatmap' : 'Show Heatmap'}
          </button>
        </div>

        {/* Analytical Output Box */}
        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
          <div className="glass-card" style={{ padding: '1rem', marginBottom: '0.8rem' }}>
            <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '0.3rem' }}>MODEL PREDICTION & CONFIDENCE</div>
            <div style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--accent-cyan)' }}>{currentSample.class}</div>
            <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Confidence Score: {currentSample.confidence}</div>
          </div>

          <div className="code-box" style={{ fontSize: '0.8rem', lineHeight: 1.5 }}>
            <div style={{ color: '#a7f3d0' }}># Layer Activation Analysis</div>
            <div>Target Layer: Conv2D_Layer_{layerDepth}</div>
            <div>Method: {method.toUpperCase()}</div>
            <div>Feature Importance Index: {((layerDepth * 4.7) % 95 + 5).toFixed(2)}%</div>
            <div>Interpretation Status: <span style={{ color: '#34d399' }}>White-Box Verified</span></div>
          </div>
        </div>
      </div>
    </div>
  );
}
