'use client';

import { useRef, useState } from 'react';
import Image from 'next/image';
import { Swiper, SwiperSlide } from 'swiper/react';
import type { Swiper as SwiperType } from 'swiper';
import { motion } from 'framer-motion';
import 'swiper/css';
import { caseStudies } from '@/constants/content';
import { fadeUp, scaleIn, stagger, viewport } from '@/lib/motion';

export default function AIInAction() {
  const swiperRef = useRef<SwiperType | null>(null);
  const [current, setCurrent] = useState(1);
  const total = caseStudies.length;

  return (
    <section className="ai-action-section">
      {/* Centered heading */}
      <motion.div
        className="ai-action-head"
        variants={stagger(0.1)}
        initial="hidden"
        whileInView="visible"
        viewport={viewport}
      >
        <motion.h2 variants={fadeUp} className="h5-head" style={{ color: '#fff', fontWeight: 500, margin: 0 }}>
          AI In Action
        </motion.h2>
        <motion.p variants={fadeUp} className="ai-action-desc">
          For every enterprise, our AI solutions improve your business by transforming your data into
          intelligence. Streamlined operations. Enhanced decision-making. Competitive edge.
        </motion.p>
      </motion.div>

      {/* Swiper — large cards with white content blocks overlapping the image */}
      <motion.div
        className="ai-action-track"
        variants={scaleIn}
        initial="hidden"
        whileInView="visible"
        viewport={viewport}
      >
        <Swiper
          onSwiper={(swiper) => { swiperRef.current = swiper; }}
          onSlideChange={(swiper) => setCurrent(swiper.activeIndex + 1)}
          slidesPerView="auto"
          spaceBetween={16}
        >
          {caseStudies.map((c) => (
            <SwiperSlide key={c.id}>
              <div className="ai-card">
                <div className="ai-card-img">
                  <Image
                    src={c.img}
                    alt={c.title}
                    width={600}
                    height={420}
                    sizes="(max-width: 768px) 100vw, 45vw"
                    style={{ width: '100%', height: 'auto', display: 'block' }}
                  />
                </div>
                <div className="ai-card-body">
                  <span className="label-head">{c.label}</span>
                  <h3 className="ai-card-title">{c.title}</h3>
                  <p>{c.description}</p>
                  <div className="ai-card-btn">
                    <a href={c.link} className="cta-btn">
                      I&apos;m Curious <i className="bi bi-arrow-right" style={{ fontSize: 14 }} />
                    </a>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </motion.div>

      {/* Controls — centered below the carousel */}
      <div className="ai-action-controls">
        <div className="swiper-controls">
          <button className="sw-btn" onClick={() => swiperRef.current?.slidePrev()} disabled={current === 1} aria-label="Previous">
            <i className="bi bi-chevron-left" />
          </button>
          <div className="sw-counter" style={{ color: '#fff' }}>
            <span className="cur">{current}</span>
            <span> / {total}</span>
          </div>
          <button className="sw-btn" onClick={() => swiperRef.current?.slideNext()} disabled={current === total} aria-label="Next">
            <i className="bi bi-chevron-right" />
          </button>
        </div>
      </div>
    </section>
  );
}
