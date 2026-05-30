'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { articles, statCards } from '@/constants/content';
import { fadeUp, scaleIn, stagger, viewport } from '@/lib/motion';

export default function Insights() {
  return (
    <section className="insights-section">
      <div style={{ maxWidth: 1748, margin: '0 auto', padding: '0 24px' }}>
        {/* Centered heading */}
        <motion.div
          className="insights-head"
          variants={stagger(0.12)}
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
        >
          <motion.h2 variants={fadeUp} className="h5-head" style={{ color: '#0e0a42', fontWeight: 500, margin: 0 }}>
            Our Advantage &amp; Proven Process
          </motion.h2>
          <motion.p variants={fadeUp} className="insights-desc">
            Connecting ideas to impact — guides, case studies, and insights from our work building
            intelligent enterprise systems.
          </motion.p>
        </motion.div>

        {/* Row 1 — wide horizontal card + narrow vertical card */}
        <motion.div
          className="insights-row"
          variants={stagger(0.1)}
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
        >
          <motion.div variants={scaleIn} style={{ gridColumn: 'span 7' }}>
            <article className="blog-card horizontal">
              <div className="blog-img">
                <Image src={articles[0].img} alt={articles[0].title} fill sizes="(max-width: 768px) 100vw, 23vw" style={{ objectFit: 'cover' }} />
              </div>
              <div className="blog-body">
                <span className="label-head">{articles[0].label}</span>
                <h3>{articles[0].title}</h3>
                {articles[0].date && <p className="blog-date">{articles[0].date}</p>}
                <p>{articles[0].description}</p>
                <a href={articles[0].link} className="cta-link">Read More <i className="bi bi-arrow-right" style={{ fontSize: 12 }} /></a>
              </div>
            </article>
          </motion.div>

          <motion.div variants={scaleIn} style={{ gridColumn: 'span 5' }}>
            <article className="blog-card">
              <div className="blog-img" style={{ height: 240 }}>
                <Image src={articles[1].img} alt={articles[1].title} fill sizes="(max-width: 768px) 100vw, 40vw" style={{ objectFit: 'cover' }} />
              </div>
              <div className="blog-body">
                <span className="label-head">{articles[1].label}</span>
                <h3>{articles[1].title}</h3>
                {articles[1].date && <p className="blog-date">{articles[1].date}</p>}
                <a href={articles[1].link} className="cta-link">Read More <i className="bi bi-arrow-right" style={{ fontSize: 12 }} /></a>
              </div>
            </article>
          </motion.div>
        </motion.div>

        {/* Row 2 — narrow vertical card + wide horizontal card */}
        <motion.div
          className="insights-row"
          variants={stagger(0.1)}
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
        >
          <motion.div variants={scaleIn} style={{ gridColumn: 'span 5' }}>
            <article className="blog-card">
              <div className="blog-img" style={{ height: 240 }}>
                <Image src={articles[2].img} alt={articles[2].title} fill sizes="(max-width: 768px) 100vw, 40vw" style={{ objectFit: 'cover' }} />
              </div>
              <div className="blog-body">
                <span className="label-head">{articles[2].label}</span>
                <h3>{articles[2].title}</h3>
                {articles[2].date && <p className="blog-date">{articles[2].date}</p>}
                <a href={articles[2].link} className="cta-link">Read More <i className="bi bi-arrow-right" style={{ fontSize: 12 }} /></a>
              </div>
            </article>
          </motion.div>

          <motion.div variants={scaleIn} style={{ gridColumn: 'span 7' }}>
            <article className="blog-card horizontal">
              <div className="blog-img">
                <Image src={articles[3].img} alt={articles[3].title} fill sizes="(max-width: 768px) 100vw, 23vw" style={{ objectFit: 'cover' }} />
              </div>
              <div className="blog-body">
                <span className="label-head">{articles[3].label}</span>
                <h3>{articles[3].title}</h3>
                {articles[3].date && <p className="blog-date">{articles[3].date}</p>}
                <p>{articles[3].description}</p>
                <a href={articles[3].link} className="cta-link">Read More <i className="bi bi-arrow-right" style={{ fontSize: 12 }} /></a>
              </div>
            </article>
          </motion.div>
        </motion.div>

        {/* Stats / Why-choose-us row */}
        <motion.div
          variants={scaleIn}
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
          style={{ marginTop: 24 }}
        >
          <div className="investors-row">
            {statCards.map((stat, i) => (
              <div key={i} className="inv-side">
                <div style={{ position: 'relative', width: '100%', height: 180, borderRadius: 8, overflow: 'hidden', marginBottom: 16 }}>
                  <Image src={stat.img} alt={stat.title} fill sizes="(max-width: 1024px) 100vw, 30vw" style={{ objectFit: 'cover' }} />
                </div>
                <span className="label-head">{stat.label}</span>
                <h3 style={{ marginTop: 10 }}>{stat.title}</h3>
                <p>{stat.description}</p>
                <a href={stat.link} className="cta-link">Know More <i className="bi bi-arrow-right" style={{ fontSize: 12 }} /></a>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={viewport} style={{ textAlign: 'center', marginTop: 40 }}>
          <a href="#" className="cta-btn">Start the Journey <i className="bi bi-arrow-right" /></a>
        </motion.div>
      </div>
    </section>
  );
}
