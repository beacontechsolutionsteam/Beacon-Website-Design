'use client';

import { useState } from 'react';
import { navItems, menuSections } from '@/constants/navigation';
import { useScrolled } from '@/hooks/useScrolled';
import { useBodyLock } from '@/hooks/useBodyLock';

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [activeMenu, setActiveMenu] = useState(0);

  const scrolled = useScrolled();
  useBodyLock(menuOpen || searchOpen);

  return (
    <>
      <header className="site-header">
        <nav className="main-nav">
          <div className={`nav-inner${scrolled ? ' scrolled' : ''}`}>
            {/* Left: Hamburger + Logo */}
            <div className="nav-left">
              <button
                className="menu-toggle"
                onClick={() => setMenuOpen(true)}
                aria-label="Open menu"
              >
                <span className="h-line" />
                <span className="h-line" />
                <span className="h-line" />
              </button>

              <div className="brand-logo">
                <a href="/" title="Beacon TekSol Home" className="brand-link" aria-label="Beacon TekSol Home">
                  <span className="brand-beacon">BEACON</span>
                  <span className="brand-teksol">TEKSOL</span>
                </a>
              </div>
            </div>

            {/* Centre: Nav Links pill */}
            <ul className="nav-links">
              {navItems.map((item) => (
                <li key={item.label}>
                  <a href={item.href}>{item.label}</a>
                </li>
              ))}
            </ul>

            {/* Ask AI Button — search + sparkle icon (matches reference) */}
            <button className="ask-ai-btn" onClick={() => setSearchOpen(true)}>
              <svg width="14" height="16" viewBox="0 0 13 15" fill="none">
                <path
                  d="M9.02198 7.89288C9.22819 7.27453 9.53256 6.64032 9.91234 6.10886C10.5963 5.15192 11.5692 4.63816 12.6446 4.22623C12.6733 4.2152 12.7053 4.23658 12.6952 4.18624C11.7292 3.83017 10.7664 3.34009 10.1018 2.53279C9.60797 1.93306 9.31348 1.26644 9.02818 0.552694C9.01692 0.52442 9.03922 0.491779 8.98818 0.501894C8.62841 1.45769 8.15529 2.40843 7.35758 3.07206C6.75366 3.57479 6.07778 3.88051 5.35432 4.16854C5.32605 4.1798 5.2934 4.1575 5.30352 4.20854C6.3102 4.57702 7.29804 5.09399 7.96541 5.95416C8.45093 6.57964 8.65737 7.15799 8.97416 7.86047C8.98634 7.88759 8.96336 7.90207 9.02198 7.89288Z"
                  fill="white"
                />
                <path
                  d="M6.2627 0.888603C6.74328 0.888603 7.21245 0.94285 7.66309 1.04583C7.40391 1.556 7.10239 1.98465 6.71777 2.30462C6.6777 2.33797 6.63592 2.36883 6.59473 2.40032C6.4852 2.39284 6.3742 2.3886 6.2627 2.3886C3.63265 2.3891 1.50024 4.5212 1.5 7.1513C1.50013 9.78149 3.63258 11.9145 6.2627 11.915C8.89323 11.915 11.0262 9.7818 11.0264 7.1513C11.0263 6.89348 11.0051 6.6407 10.9658 6.39446C11.3179 6.00991 11.7591 5.71936 12.2949 5.4638C12.445 6.00134 12.5263 6.56743 12.5264 7.1513C12.5263 9.04481 11.6845 10.7412 10.3564 11.8896L11.9609 14.1367L10.7402 15.0077L9.11133 12.7284C8.2567 13.1657 7.28862 13.415 6.2627 13.415C2.80416 13.4145 0.000131092 10.6099 0 7.1513C0.000243478 3.69277 2.80423 0.889099 6.2627 0.888603ZM7.88965 2.67278C7.8593 2.66176 7.8285 2.65195 7.79785 2.64153C7.86345 2.56708 7.9239 2.48863 7.98438 2.41009L7.88965 2.67278Z"
                  fill="white"
                />
              </svg>
              <span className="btn-text">Ask AI</span>
            </button>
          </div>
        </nav>
      </header>

      {/* Overlay */}
      <div
        className={`overlay ${menuOpen ? 'show' : ''}`}
        onClick={() => setMenuOpen(false)}
      />

      {/* Side Burger Menu */}
      <div
        className={`side-menu ${menuOpen ? 'show' : ''}`}
        role="dialog"
        aria-label="Main navigation"
      >
        <div className="side-menu-header">
          <a
            href="/"
            title="Beacon TekSol Home"
            className="brand-link brand-link--dark"
            aria-label="Beacon TekSol Home"
            onClick={() => setMenuOpen(false)}
          >
            <span className="brand-beacon">BEACON</span>
            <span className="brand-teksol">TEKSOL</span>
          </a>
          <button className="side-close" onClick={() => setMenuOpen(false)} aria-label="Close menu">
            <i className="bi bi-x" />
          </button>
        </div>

        <div className="side-menu-body">
          <div className="side-nav">
            <ul>
              {menuSections.map((section, i) => (
                <li key={section.label}>
                  <button
                    className={`menu-item-btn ${activeMenu === i ? 'active' : ''}`}
                    onClick={() => setActiveMenu(i)}
                  >
                    <span>{section.label}</span>
                    <i className="bi bi-chevron-right" style={{ fontSize: 13 }} />
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {menuSections.map((section, i) => (
            <div
              key={section.label}
              className={`side-submenu ${activeMenu === i ? 'active' : ''}`}
            >
              <h3
                style={{
                  fontSize: 20,
                  fontWeight: 300,
                  color: '#0e0a42',
                  marginBottom: 20,
                  letterSpacing: '-0.5px',
                }}
              >
                {section.label}
              </h3>
              <div className="sub-cols">
                {section.items.map((item) => (
                  <a key={item} href="#" className="sub-link">
                    {item}
                  </a>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="side-footer">
          <a href="#">About Us</a>
          <a href="#">Services</a>
          <a href="#">Case Studies</a>
          <a href="#">Blog</a>
          <a href="#">Contact Us</a>
          <div className="social-icons">
            <a href="#" aria-label="LinkedIn"><i className="bi bi-linkedin" /></a>
            <a href="#" aria-label="Twitter / X"><i className="bi bi-twitter-x" /></a>
            <a href="#" aria-label="Facebook"><i className="bi bi-facebook" /></a>
            <a href="#" aria-label="YouTube"><i className="bi bi-youtube" /></a>
          </div>
        </div>
      </div>

      {/* Get Started Modal */}
      <div
        className={`overlay ${searchOpen ? 'show' : ''}`}
        style={{ zIndex: 1200 }}
        onClick={() => setSearchOpen(false)}
      />
      <div
        style={{
          position: 'fixed',
          top: 0,
          right: 0,
          bottom: 0,
          width: 500,
          maxWidth: '100%',
          background: '#fff',
          zIndex: 1300,
          transform: searchOpen ? 'translateX(0)' : 'translateX(100%)',
          transition: 'transform 0.4s ease',
          display: 'flex',
          flexDirection: 'column',
          boxShadow: '-4px 0 40px rgba(0,0,0,0.15)',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '20px 24px',
            borderBottom: '1px solid #e9eef7',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
              <path
                d="M14.187 8.096L15 5.25L15.813 8.096C16.023 8.831 16.417 9.501 16.958 10.041C17.498 10.582 18.168 10.976 18.903 11.186L21.75 12L18.904 12.813C18.169 13.023 17.499 13.417 16.959 13.958C16.418 14.498 16.024 15.168 15.814 15.903L15 18.75L14.187 15.904C13.977 15.169 13.583 14.499 13.042 13.959C12.502 13.418 11.832 13.024 11.097 12.814L8.25 12L11.096 11.187C11.831 10.977 12.501 10.583 13.041 10.042C13.582 9.502 13.976 8.832 14.186 8.097L14.187 8.096Z"
                fill="#0e0a42"
                stroke="#0e0a42"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M6 14.25L5.741 15.285C5.593 15.879 5.286 16.421 4.853 16.853C4.421 17.286 3.879 17.593 3.285 17.741L2.25 18L3.285 18.259C3.879 18.407 4.421 18.714 4.853 19.147C5.286 19.579 5.593 20.122 5.741 20.715L6 21.75L6.259 20.715C6.407 20.122 6.714 19.58 7.146 19.147C7.579 18.714 8.121 18.408 8.714 18.259L9.75 18L8.714 17.741C8.121 17.593 7.579 17.286 7.146 16.853C6.714 16.42 6.407 15.878 6.259 15.285L6 14.25Z"
                fill="#0e0a42"
                stroke="#0e0a42"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <span style={{ fontSize: 20, fontWeight: 500, color: '#0e0a42' }}>Ask AI</span>
          </div>
          <button
            className="cta-btn cta-btn-white"
            onClick={() => setSearchOpen(false)}
            style={{ padding: '8px 16px', fontSize: 13 }}
          >
            Close <i className="bi bi-x" />
          </button>
        </div>

        <div
          style={{
            flex: 1,
            padding: '24px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'flex-end',
          }}
        >
          <div style={{ background: '#f4f6fb', borderRadius: 16, padding: '16px 20px' }}>
            <textarea
              placeholder="Tell us about your project — website, web app, or AI integration..."
              style={{
                width: '100%',
                border: 'none',
                background: 'transparent',
                fontSize: 15,
                fontFamily: 'inherit',
                resize: 'none',
                outline: 'none',
                minHeight: 60,
                color: '#0e0a42',
              }}
            />
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                marginTop: 8,
              }}
            >
              <span style={{ fontSize: 12, color: '#888' }}>
                48-hour proposal turnaround · No obligation
              </span>
              <button className="send-btn">
                <i className="bi bi-arrow-right" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
