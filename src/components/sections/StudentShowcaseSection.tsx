"use client";

import React, { useEffect, useRef, useState } from "react";
import { studentShowcaseData } from "@/data/showcase";
import { WordReveal } from "@/components/motion/MotionPrimitives";
import styles from "./StudentShowcaseSection.module.css";

export function StudentShowcaseSection() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeSlide, setActiveSlide] = useState(0);
  const [scrollScale, setScrollScale] = useState(0.5);
  const [scrollTranslateY, setScrollTranslateY] = useState(-150);
  const [isDesktop, setIsDesktop] = useState(true);
  const [manualOverride, setManualOverride] = useState(false);

  // Match Framer's 1200ms automatic showcase variant cycle (ANyDP)
  useEffect(() => {
    if (manualOverride) return;
    const timer = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % studentShowcaseData.slides.length);
    }, 1200);
    return () => window.clearInterval(timer);
  }, [manualOverride]);

  useEffect(() => {
    const updateViewport = () => {
      setIsDesktop(window.innerWidth >= 1400);
    };
    const onScroll = () => {
      updateViewport();
      const el = trackRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const total = el.offsetHeight - window.innerHeight;
      if (total <= 0) {
        setScrollScale(1);
        setScrollTranslateY(0);
        return;
      }
      const ratio = Math.min(Math.max(-rect.top / total, 0), 1);
      // Match Framer scroll target #13: scale(0.5) translateY(-150px) -> scale(1) translateY(-50px)
      const scaleProgress = Math.min(ratio / 0.45, 1);
      setScrollScale(0.5 + scaleProgress * 0.5);
      setScrollTranslateY(-150 + scaleProgress * 100);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const effectiveScale = isDesktop && !manualOverride ? scrollScale : 1;
  const effectiveY = isDesktop && !manualOverride ? scrollTranslateY : 0;

  return (
    <section id="student-showcase" className={styles.section}>
      <div className={styles.inner}>
        <div className={styles.header}>
          <div className="icon-badge-dark">
            <img src={studentShowcaseData.icon} alt="" width={16} height={16} />
          </div>
          <WordReveal
            as="h2"
            lines={[studentShowcaseData.heading]}
            className={`type-h2 ${styles.heading}`}
          />
        </div>

        <div ref={trackRef} className={styles.scrollArea}>
          <div className={styles.stickyFrameWrap}>
            <div
              className={styles.frame}
              style={{
                transform: `translate3d(0, ${effectiveY}px, 0) scale(${effectiveScale})`,
                transformOrigin: "center top",
              }}
            >
              {studentShowcaseData.slides.map((slide, idx) => (
                <div
                  key={slide.id}
                  className={styles.slideLayer}
                  style={{ opacity: idx === activeSlide ? 1 : 0 }}
                >
                  <img
                    src={slide.image}
                    alt={slide.title}
                    className={styles.slideImg}
                  />
                </div>
              ))}
            </div>

            {/* Subtle accessible slide selector dots */}
            <div className={styles.dotsBar} role="tablist" aria-label="Student project previews">
              {studentShowcaseData.slides.map((slide, idx) => {
                const isActive = idx === activeSlide;
                return (
                  <button
                    key={slide.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-label={slide.title}
                    onClick={() => {
                      setManualOverride(true);
                      setActiveSlide(idx);
                    }}
                    className={`${styles.dotBtn} ${isActive ? styles.dotBtnActive : ""}`}
                  />
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
