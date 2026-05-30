'use client';

import { useState } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { heroRecommendations } from '@/constants/content';
import { fadeUp, fadeIn, stagger, viewport } from '@/lib/motion';

export default function Hero() {
  const [query, setQuery] = useState('');

  return (
    <section className="hero-section">
      <div className="hero-bg-img">
        <Image
          src="/images/ai-mountain-01.jpg"
          alt="Enterprise Technology Solutions - Beacon Teksol"
          fill
          style={{ objectFit: 'cover' }}
          priority
          quality={90}
        />
      </div>
      <div className="hero-gradient" />

      <div className="hero-inner">
        {/* Pre-text lines */}
        <motion.div
          variants={stagger(0.12)}
          initial="hidden"
          animate="visible"
          style={{ marginBottom: 12 }}
        >
          <motion.p variants={fadeIn} className="hero-pre-text" style={{ opacity: 0.85, marginBottom: 4 }}>
            Enterprise Technology Solutions
          </motion.p>
          <motion.p variants={fadeUp} style={{ fontSize: 'clamp(14px,2vw,18px)', color: 'rgba(255,255,255,0.9)', marginBottom: 4, fontWeight: 400 }}>
            Build the Future with Intelligence
          </motion.p>
          <motion.p variants={fadeUp} style={{ fontSize: 'clamp(14px,2vw,18px)', color: 'rgba(255,255,255,0.9)', marginBottom: 20, fontWeight: 400 }}>
            From stunning websites to enterprise AI ecosystems — we integrate intelligence into every layer of your business.
          </motion.p>
        </motion.div>

        {/* H1 */}
        <motion.h1
          className="h1-head hero-title"
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          transition={{ delay: 0.35, duration: 0.7 }}
        >
          Innovate · Integrate · Elevate
        </motion.h1>

        {/* Mic button — floats above the search form */}
        <motion.div
          className="hero-mic-wrap"
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          transition={{ delay: 0.48, duration: 0.5 }}
        >
          <button className="hero-mic-btn" aria-label="Voice search">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" style={{ position: 'relative', zIndex: 1 }}>
              <path d="M12 1C10.343 1 9 2.343 9 4V12C9 13.657 10.343 15 12 15C13.657 15 15 13.657 15 12V4C15 2.343 13.657 1 12 1Z" fill="white"/>
              <path d="M5 10C5 14.418 8.134 18 12 18C15.866 18 19 14.418 19 10" stroke="white" strokeWidth="2" strokeLinecap="round"/>
              <path d="M12 18V22" stroke="white" strokeWidth="2" strokeLinecap="round"/>
              <path d="M8 22H16" stroke="white" strokeWidth="2" strokeLinecap="round"/>
            </svg>
          </button>
        </motion.div>

        {/* Search box */}
        <motion.div
          className="hero-search-wrap"
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          transition={{ delay: 0.55, duration: 0.65 }}
        >
          <div className="search-row">
            <div className="sparkle-icon">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                <path d="M14.187 8.096L15 5.25L15.813 8.096C16.023 8.831 16.417 9.501 16.958 10.041C17.498 10.582 18.168 10.976 18.903 11.186L21.75 12L18.904 12.813C18.169 13.023 17.499 13.417 16.959 13.958C16.418 14.498 16.024 15.168 15.814 15.903L15 18.75L14.187 15.904C13.977 15.169 13.583 14.499 13.042 13.959C12.502 13.418 11.832 13.024 11.097 12.814L8.25 12L11.096 11.187C11.831 10.977 12.501 10.583 13.041 10.042C13.582 9.502 13.976 8.832 14.186 8.097L14.187 8.096Z" fill="#0e0a42" stroke="#0e0a42" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M6 14.25L5.741 15.285C5.593 15.879 5.286 16.421 4.853 16.853C4.421 17.286 3.879 17.593 3.285 17.741L2.25 18L3.285 18.259C3.879 18.407 4.421 18.714 4.853 19.147C5.286 19.579 5.593 20.122 5.741 20.715L6 21.75L6.259 20.715C6.407 20.122 6.714 19.58 7.146 19.147C7.579 18.714 8.121 18.408 8.714 18.259L9.75 18L8.714 17.741C8.121 17.593 7.579 17.286 7.146 16.853C6.714 16.42 6.407 15.878 6.259 15.285L6 14.25Z" fill="#0e0a42" stroke="#0e0a42" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M6.5 4L6.303 4.5915C6.248 4.757 6.155 4.908 6.031 5.031C5.908 5.155 5.757 5.248 5.5915 5.303L5 5.5L5.5915 5.697C5.757 5.752 5.908 5.845 6.031 5.969C6.155 6.092 6.248 6.243 6.303 6.4085L6.5 7L6.697 6.4085C6.752 6.243 6.845 6.092 6.969 5.969C7.092 5.845 7.243 5.752 7.4085 5.697L8 5.5L7.4085 5.303C7.243 5.248 7.092 5.155 6.969 5.031C6.845 4.908 6.752 4.757 6.697 4.5915L6.5 4Z" fill="#0e0a42" stroke="#0e0a42" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            <textarea
              className="ai-textarea"
              placeholder="Tell us what you want to build..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              rows={2}
            />
          </div>
          <div className="search-actions">
            <span className="ai-note">48-hour proposal turnaround · No obligation consultation</span>
            <button className="send-btn" disabled={!query.trim()} aria-label="Submit">
              <i className="bi bi-arrow-right" />
            </button>
          </div>

          {/* Recommendation chips — staggered */}
          <motion.div
            className="rec-tags"
            variants={stagger(0.08)}
            initial="hidden"
            animate="visible"
            transition={{ delayChildren: 0.75 }}
          >
            {heroRecommendations.map((rec) => (
              <motion.button
                key={rec}
                className="rec-tag"
                variants={fadeUp}
                onClick={() => setQuery(rec)}
              >
                {rec}
              </motion.button>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
