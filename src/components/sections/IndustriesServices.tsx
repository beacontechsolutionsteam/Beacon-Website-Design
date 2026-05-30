'use client';

import { motion } from 'framer-motion';
import { techColumns } from '@/constants/content';
import { fadeUp, scaleIn, stagger, viewport } from '@/lib/motion';

export default function IndustriesServices() {
  return (
    <section className="industries-section">
      <div style={{ maxWidth: 1748, margin: '0 auto', padding: '0 24px' }}>
        {/* Heading */}
        <motion.div
          variants={stagger(0.12)}
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
          style={{ marginBottom: 48 }}
        >
          <motion.p variants={fadeUp} style={{ fontSize: 13, color: '#765fb8', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '2px', marginBottom: 8 }}>
            Our Stack
          </motion.p>
          <motion.h2 variants={fadeUp} className="h3-head" style={{ color: '#0e0a42', margin: 0 }}>
            Technologies &amp; Capabilities
          </motion.h2>
        </motion.div>

        {/* Tech grid — columns stagger in */}
        <motion.div
          variants={stagger(0.08)}
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
          style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '0' }}
        >
          {techColumns.map((col, ci) => (
            <motion.div key={ci} variants={fadeUp} className="ind-col">
              {col.map((item) => (
                <div key={item.label} className="ind-item">
                  <a href={item.href} className="ind-link">
                    <span>{item.label}</span>
                    <i className="bi bi-arrow-right" style={{ fontSize: 13, opacity: 0.5 }} />
                  </a>
                </div>
              ))}
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          variants={scaleIn}
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
          style={{ marginTop: 48, textAlign: 'center' }}
        >
          <a href="#" className="cta-btn">
            Start a Project <i className="bi bi-arrow-right" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
