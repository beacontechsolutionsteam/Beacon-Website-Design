'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { slideLeft, slideRight, stagger, viewport } from '@/lib/motion';

export default function Careers() {
  return (
    <section className="careers-section">
      <div style={{ maxWidth: 1748, margin: '0 auto', padding: '0 24px' }}>
        <div className="careers-inner">
          {/* Image slides in from the left */}
          <motion.div
            className="careers-img"
            variants={slideLeft}
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
          >
            <Image
              src="/images/hm-careers.png"
              alt="Start Your Journey with Beacon Teksol"
              width={600}
              height={441}
              style={{ width: '100%', height: 'auto', borderRadius: 25 }}
            />
          </motion.div>

          {/* Text slides in from the right */}
          <motion.div
            className="careers-text"
            variants={stagger(0.12)}
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
          >
            <motion.span variants={slideRight} className="label-head" style={{ marginBottom: 16, display: 'inline-block' }}>
              Start Your Journey
            </motion.span>
            <motion.h2 variants={slideRight} className="h3-head" style={{ color: '#fff', marginTop: 12 }}>
              Ready to Transform Your Business?
            </motion.h2>
            <motion.p variants={slideRight}>
              Join companies that have elevated their digital presence and operational intelligence.
              Whether you need a stunning website, a robust web application, or a full AI ecosystem —
              Beacon Teksol delivers with precision, speed, and long-term support.
              Remote-first. Worldwide delivery. NDA signed upfront.
            </motion.p>
            <motion.div variants={slideRight} style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
              <a href="#" className="cta-btn cta-btn-white">
                Start Your Project <i className="bi bi-arrow-right" />
              </a>
              <a href="#" className="cta-link cta-link-light" style={{ alignSelf: 'center' }}>
                Get In Touch
              </a>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
