"use client";

import React, { useEffect, useRef, useState } from "react";
import { testimonialsData } from "@/data/testimonials";
import { StarIcon } from "@/components/icons/EducoreIcons";
import { WordReveal, RevealBlock } from "@/components/motion/MotionPrimitives";
import styles from "./TestimonialsSection.module.css";

export function TestimonialsSection() {
  const [index, setIndex] = useState(0);
  const [containerWidth, setContainerWidth] = useState<number | null>(null);
  const wrapRef = useRef<HTMLDivElement>(null);
  const dragStartX = useRef<number | null>(null);
  const total = testimonialsData.items.length;

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const updateWidth = () => {
      setContainerWidth(el.getBoundingClientRect().width);
    };
    updateWidth();
    const ro = new ResizeObserver(updateWidth);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const prev = () => setIndex((i) => (i - 1 + total) % total);
  const next = () => setIndex((i) => (i + 1) % total);

  const handlePointerDown = (e: React.PointerEvent) => {
    dragStartX.current = e.clientX;
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    if (dragStartX.current === null) return;
    const diff = e.clientX - dragStartX.current;
    if (diff < -40) next();
    else if (diff > 40) prev();
    dragStartX.current = null;
  };

  const item = testimonialsData.items[index];
  const measuredWidth = containerWidth ?? 1000;
  const isMobileSingleCard = containerWidth !== null && measuredWidth < 560;

  // Match Framer Hc dynamic sizing formula for tilted dual cards
  const cardWidth = Math.max(240, Math.min(420, measuredWidth * 0.4));
  const cardHeight = (460 / 420) * cardWidth;
  const cardOverlap = -cardWidth * 0.095;
  const quoteFontSize = Math.max(18, Math.round((cardWidth / 420) * 28));

  return (
    <section id="testimonials" className={styles.section}>
      <div className={styles.panel}>
        <div className={styles.headingGroup}>
          <span className="section-pill section-pill--lime">{testimonialsData.pill}</span>
          <WordReveal
            as="h2"
            lines={[testimonialsData.heading]}
            className={`type-h2 ${styles.heading}`}
          />
        </div>

        <RevealBlock className={styles.carouselFull}>
          <div
            ref={wrapRef}
            className={styles.carouselWrap}
            onPointerDown={handlePointerDown}
            onPointerUp={handlePointerUp}
          >
            <div key={item.id} className={`${styles.cardsStage} ${styles.cardsStageSwap}`} aria-live="polite">
            {isMobileSingleCard ? (
              <div className={styles.mobileSingleCard}>
                <div className={styles.quoteTop}>
                  <div className={styles.stars} aria-label={`${item.rating} out of 5 stars`}>
                    {Array.from({ length: item.rating }).map((_, idx) => (
                      <StarIcon key={idx} size={12} color="#ff6836" />
                    ))}
                  </div>
                  <blockquote className={styles.mobileQuoteText}>{item.quote}</blockquote>
                </div>

                <div className={styles.mobileAuthorRow}>
                  <img
                    src={item.image}
                    alt={item.name}
                    width={48}
                    height={48}
                    className={styles.mobileAvatar}
                  />
                  <div className={styles.authorMeta}>
                    <span className={styles.authorName}>{item.name}</span>
                    <span className={styles.authorRole}>{item.role}</span>
                  </div>
                </div>
              </div>
            ) : (
              <>
                <div
                  className={styles.photoCard}
                  style={{
                    width: `${cardWidth}px`,
                    height: `${cardHeight}px`,
                    marginRight: `${cardOverlap}px`,
                  }}
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className={styles.photoImg}
                  />
                </div>

                <div
                  className={styles.quoteCard}
                  style={{
                    width: `${cardWidth}px`,
                    height: `${cardHeight}px`,
                  }}
                >
                  <div className={styles.quoteTop}>
                    <div className={styles.stars} aria-label={`${item.rating} out of 5 stars`}>
                      {Array.from({ length: item.rating }).map((_, idx) => (
                        <StarIcon key={idx} size={12} color="#ff6836" />
                      ))}
                    </div>
                    <blockquote
                      className={styles.quoteText}
                      style={{ fontSize: `${quoteFontSize}px` }}
                    >
                      {item.quote}
                    </blockquote>
                  </div>

                  <div className={styles.authorMeta}>
                    <span className={styles.authorName}>{item.name}</span>
                    <span className={styles.authorRole}>{item.role}</span>
                  </div>
                </div>
              </>
            )}
          </div>

          <div className={styles.controls}>
            <button
              type="button"
              aria-label="Previous testimonial"
              onClick={prev}
              className={styles.controlBtn}
            >
              <img src={testimonialsData.prevIcon} alt="" width={16} height={16} />
            </button>

            <div className={styles.counterPill}>
              <span>
                {index + 1}/{total}
              </span>
            </div>

            <button
              type="button"
              aria-label="Next testimonial"
              onClick={next}
              className={styles.controlBtn}
            >
              <img src={testimonialsData.nextIcon} alt="" width={16} height={16} />
            </button>
          </div>
          </div>
        </RevealBlock>
      </div>
    </section>
  );
}
