'use client';

import { footerLinks, countries } from '@/constants/navigation';
import { siteConfig } from '@/constants/siteConfig';
import { useScrolled } from '@/hooks/useScrolled';

export default function Footer() {
  const showScroll = useScrolled(400);

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <>
      <footer className="site-footer" id="footer">
        <div className="footer-container">
          {/* Link columns */}
          <div className="footer-cols">
            {footerLinks.map((col) => (
              <div key={col.heading} className="footer-col">
                <p className="ftr-head">{col.heading}</p>
                <ul className="ftr-links">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <a href={link.href}>{link.label}</a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Bottom bar — location · social · copyright */}
          <div className="footer-bottom ftr-border-top">
            <div className="footer-location">
              <i className="bi bi-globe" aria-hidden="true" />
              <select aria-label="Select Location" defaultValue="">
                <option value="" disabled>
                  Location
                </option>
                {countries.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>

            <div className="footer-socials">
              {[
                { href: siteConfig.social.facebook, label: 'Facebook', icon: 'bi-facebook' },
                { href: siteConfig.social.linkedin, label: 'LinkedIn', icon: 'bi-linkedin' },
                { href: siteConfig.social.twitter, label: 'Twitter / X', icon: 'bi-twitter-x' },
                { href: siteConfig.social.youtube, label: 'YouTube', icon: 'bi-youtube' },
              ].map(({ href, label, icon }) => (
                <a key={label} href={href} aria-label={label}>
                  <span className="ftr-icon-top"><i className={`bi ${icon}`} /></span>
                  <span className="ftr-icon-btm"><i className={`bi ${icon}`} /></span>
                </a>
              ))}
            </div>

            <p className="ftr-copy">
              Copyright &copy; 2026 {siteConfig.name}
            </p>
          </div>
        </div>
      </footer>

      {/* Scroll to Top Button */}
      <button
        className={`scroll-top ${showScroll ? 'show' : ''}`}
        onClick={scrollToTop}
        aria-label="Scroll to top"
        title="Scroll to top"
      >
        <i className="bi bi-chevron-up" />
      </button>
    </>
  );
}
