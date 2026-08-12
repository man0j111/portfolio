import React, { useState, useEffect } from 'react';
import { Terminal, Moon, Sun, Menu, X, FileText, Send } from 'lucide-react';

export default function Navbar({ theme, setTheme, onOpenResume }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('about');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);

      const sections = ['about', 'skills', 'experience', 'projects', 'publications', 'achievements', 'contact'];
      const scrollPosition = window.scrollY + 200;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'About', href: '#about', id: 'about' },
    { name: 'Skills', href: '#skills', id: 'skills' },
    { name: 'Experience', href: '#experience', id: 'experience' },
    { name: 'Projects', href: '#projects', id: 'projects' },
    { name: 'Research', href: '#publications', id: 'publications' },
    { name: 'Honors', href: '#achievements', id: 'achievements' },
    { name: 'Contact', href: '#contact', id: 'contact' }
  ];

  const cycleTheme = () => {
    if (theme === 'dark') setTheme('light');
    else setTheme('dark');
  };

  const getThemeIcon = () => {
    if (theme === 'light') return <Sun size={18} className="text-amber-500" />;
    return <Moon size={18} className="text-cyan-400" />;
  };

  return (
    <nav
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 50,
        transition: 'all 0.3s ease',
        background: scrolled ? 'var(--glass-bg)' : 'transparent',
        backdropFilter: scrolled ? 'blur(16px)' : 'none',
        WebkitBackdropFilter: scrolled ? 'blur(16px)' : 'none',
        borderBottom: scrolled ? '1px solid var(--border-color)' : '1px solid transparent',
        padding: scrolled ? '0.8rem 0' : '1.3rem 0'
      }}
    >
      <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        {/* Brand Logo */}
        <a
          href="#about"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.6rem',
            textDecoration: 'none',
            color: 'var(--text-primary)',
            fontWeight: 800,
            fontSize: '1.25rem',
            fontFamily: 'var(--font-mono)'
          }}
        >
          <div
            style={{
              width: '38px',
              height: '38px',
              borderRadius: '10px',
              background: 'linear-gradient(135deg, var(--accent-cyan), var(--accent-purple))',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 0 15px var(--accent-cyan-glow)'
            }}
          >
            <Terminal size={20} color="#ffffff" />
          </div>
          <span>
            MANOJ <span className="text-gradient-cyan">S V</span>
          </span>
        </a>

        {/* Desktop Links */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '1.8rem' }} className="desktop-only">
          <div style={{ display: 'flex', gap: '1.2rem' }}>
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={link.href}
                style={{
                  color: activeSection === link.id ? 'var(--accent-cyan)' : 'var(--text-secondary)',
                  textDecoration: 'none',
                  fontSize: '0.925rem',
                  fontWeight: activeSection === link.id ? 700 : 500,
                  transition: 'color 0.2s ease',
                  position: 'relative',
                  padding: '0.3rem 0'
                }}
              >
                {link.name}
                {activeSection === link.id && (
                  <span
                    style={{
                      position: 'absolute',
                      bottom: 0,
                      left: 0,
                      right: 0,
                      height: '2px',
                      background: 'linear-gradient(90deg, var(--accent-cyan), var(--accent-purple))',
                      borderRadius: '2px'
                    }}
                  />
                )}
              </a>
            ))}
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            {/* Theme Toggle */}
            <button
              onClick={cycleTheme}
              title={`Theme: ${theme.toUpperCase()} (Click to toggle)`}
              className="btn btn-secondary"
              style={{
                padding: '0.5rem 0.8rem',
                fontSize: '0.85rem',
                display: 'flex',
                alignItems: 'center',
                gap: '0.4rem'
              }}
            >
              {getThemeIcon()}
              <span style={{ textTransform: 'capitalize' }}>{theme}</span>
            </button>

            {/* Resume Button */}
            <button onClick={onOpenResume} className="btn btn-primary" style={{ padding: '0.5rem 1.1rem', fontSize: '0.875rem' }}>
              <FileText size={16} /> Resume
            </button>
          </div>
        </div>

        {/* Mobile Hamburger Button */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }} className="mobile-only">
          <button onClick={cycleTheme} className="btn btn-secondary" style={{ padding: '0.4rem 0.6rem' }}>
            {getThemeIcon()}
          </button>

          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            style={{
              background: 'transparent',
              border: 'none',
              color: 'var(--text-primary)',
              cursor: 'pointer',
              padding: '0.4rem'
            }}
          >
            {mobileOpen ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileOpen && (
        <div
          style={{
            position: 'absolute',
            top: '100%',
            left: 0,
            right: 0,
            background: 'var(--bg-secondary)',
            borderBottom: '1px solid var(--border-color)',
            padding: '1.5rem',
            display: 'flex',
            flexDirection: 'column',
            gap: '1rem',
            boxShadow: '0 20px 40px rgba(0,0,0,0.5)'
          }}
        >
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              style={{
                color: activeSection === link.id ? 'var(--accent-cyan)' : 'var(--text-primary)',
                textDecoration: 'none',
                fontSize: '1.05rem',
                fontWeight: 600
              }}
            >
              {link.name}
            </a>
          ))}
          <button
            onClick={() => {
              setMobileOpen(false);
              onOpenResume();
            }}
            className="btn btn-primary"
            style={{ marginTop: '0.5rem' }}
          >
            <FileText size={18} /> View & Print Resume
          </button>
        </div>
      )}

      <style>{`
        @media (max-width: 868px) {
          .desktop-only { display: none !important; }
        }
        @media (min-width: 869px) {
          .mobile-only { display: none !important; }
        }
      `}</style>
    </nav>
  );
}
