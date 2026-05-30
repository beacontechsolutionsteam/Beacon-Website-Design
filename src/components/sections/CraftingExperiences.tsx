'use client';

import { useState } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { experiences } from '@/constants/content';
import { fadeUp, scaleIn, stagger, viewport } from '@/lib/motion';

export default function CraftingExperiences() {
  const [activeIndex, setActiveIndex] = useState(1);

  return (
    <section className="crafting-section">
      <div style={{ maxWidth: 1725, margin: '0 auto', padding: '0 24px' }}>
        {/* Heading */}
        <motion.div
          variants={stagger(0.12)}
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
          style={{ textAlign: 'center', marginBottom: 40 }}
        >
          <motion.h2 variants={fadeUp} className="h3-head" style={{ color: '#0e0a42' }}>
            Crafting <span className="crafting-highlight">Intelligent</span> Solutions
          </motion.h2>
          <motion.p variants={fadeUp} style={{ fontSize: 16, color: '#666', maxWidth: 680, margin: '16px auto 0', lineHeight: 1.6 }}>
            Whether you&apos;re building your first digital product, scaling an enterprise platform,
            or embedding AI into your operations — we deliver with precision.
          </motion.p>
          <motion.div variants={fadeUp} style={{ marginTop: 28 }}>
            <a href="#" className="cta-btn">
              I&apos;m Curious <i className="bi bi-arrow-right" style={{ fontSize: 14 }} />
            </a>
          </motion.div>
        </motion.div>

        {/* Panels */}
        <motion.div
          className="craft-panels"
          variants={stagger(0.1)}
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
        >
          {experiences.map((exp, i) => (
            <motion.div
              key={exp.id}
              variants={scaleIn}
              className={`craft-panel${activeIndex === i ? ' active' : ''}`}
              onMouseEnter={() => setActiveIndex(i)}
            >
              <div className="craft-inner">
                <div className="craft-img-block">
                  <Image
                    src={exp.img}
                    alt={exp.title}
                    width={600}
                    height={497}
                    style={{ width: '100%', height: 'auto', display: 'block' }}
                  />
                </div>
                <div className="craft-content-block">
                  <h3 className="craft-panel-title">{exp.title}</h3>
                  <p className="craft-panel-text">{exp.description}</p>
                  <a href={exp.link} className="cta-link craft-panel-link">
                    Learn More <i className="bi bi-arrow-right" style={{ fontSize: 13, marginLeft: 4 }} />
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
