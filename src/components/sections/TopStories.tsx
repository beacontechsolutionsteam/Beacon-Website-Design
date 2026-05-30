'use client';

import { useRef, useState } from 'react';
import Image from 'next/image';
import { Swiper, SwiperSlide } from 'swiper/react';
import type { Swiper as SwiperType } from 'swiper';
import { motion } from 'framer-motion';
import 'swiper/css';
import { stories } from '@/constants/content';
import { fadeUp, scaleIn, viewport } from '@/lib/motion';

export default function TopStories() {
  const swiperRef = useRef<SwiperType | null>(null);
  const [current, setCurrent] = useState(1);
  const total = stories.length;

  return (
    <section className="stories-section">
      {/* Header — constrained container (aligns with the rest of the site) */}
      <motion.div
        className="stories-head"
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={viewport}
      >
        <h2 className="recmd-head">Top Stories</h2>
        <div className="swiper-controls">
          <button className="sw-btn" onClick={() => swiperRef.current?.slidePrev()} disabled={current === 1} aria-label="Previous">
            <i className="bi bi-chevron-left" />
          </button>
          <div className="sw-counter">
            <span className="cur">{current}</span>
            <span> / {total}</span>
          </div>
          <button className="sw-btn" onClick={() => swiperRef.current?.slideNext()} disabled={current === total} aria-label="Next">
            <i className="bi bi-chevron-right" />
          </button>
        </div>
      </motion.div>

      {/* Swiper — full-bleed (container-fluid) so cards span wide like the reference */}
      <motion.div
        className="stories-track"
        variants={scaleIn}
        initial="hidden"
        whileInView="visible"
        viewport={viewport}
      >
        <Swiper
          onSwiper={(swiper) => { swiperRef.current = swiper; }}
          onSlideChange={(swiper) => setCurrent(swiper.activeIndex + 1)}
          slidesPerView={1.05}
          spaceBetween={24}
          breakpoints={{
            768: { slidesPerView: 1.2 },
            1024: { slidesPerView: 1.45 },
          }}
        >
          {stories.map((story) => (
            <SwiperSlide key={story.id}>
              <div className="story-card">
                <div className="story-img">
                  <Image src={story.img} alt={story.title} fill sizes="(max-width: 768px) 100vw, 40vw" style={{ objectFit: 'cover' }} />
                </div>
                <div className="story-body">
                  <h3>{story.title}</h3>
                  <a href={story.link} className="cta-link">
                    Read More <i className="bi bi-arrow-right" style={{ fontSize: 12 }} />
                  </a>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </motion.div>
    </section>
  );
}
