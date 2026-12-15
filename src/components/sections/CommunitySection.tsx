"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { communityData } from "@/data/extras";
import { WordReveal, RevealBlock } from "@/components/motion/MotionPrimitives";
import styles from "./CommunitySection.module.css";

export function CommunitySection() {
  const [activeIndex, setActiveIndex] = useState(2); // "Meet-up NYC" centered by default
  const [containerWidth, setContainerWidth] = useState(1200);
  const stageRef = useRef<HTMLDivElement>(null);
  const dragStartX = useRef<number | null>(null);
  const total = communityData.slides.length;

  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const updateWidth = () => {
      const w = el.getBoundingClientRect().width;
      if (w > 0) setContainerWidth(w);
    };
    updateWidth();
    const ro = new ResizeObserver(updateWidth);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const prev = () => setActiveIndex((i) => (i - 1 + total) % total);
  const next = () => setActiveIndex((i) => (i + 1) % total);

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

  // Exact CommunityCoverflow.CqEPukvc.mjs arc geometry
  const cardWidth = Math.max(180, Math.min(282, containerWidth * 0.196));
  const cardHeight = cardWidth / 0.741;
  const stageHeight = cardHeight * 1.14;
  const outerDist = Math.max(cardWidth * 0.95, containerWidth / 2 - cardWidth / 2 - 8);
  const xDist = [0, outerDist * 0.54, outerDist];
  const scales = [1, 0.93, 0.86];
  const yOffsets = [0, 0.02 * cardHeight, 0.092 * cardHeight];

  const current = communityData.slides[activeIndex];

  return (
    <section id="community" className={styles.section}>
      <div className={styles.inner}>
        <div className={styles.header}>
          <div className="icon-badge-dark">
            <img src={communityData.icon} alt="" width={16} height={14} />
          </div>
          <WordReveal
            as="h2"
            lines={[communityData.heading]}
            className={`type-h2 ${styles.heading}`}
          />
        </div>

        <RevealBlock className={styles.coverflowWrap}>
          <div
            ref={stageRef}
            className={styles.arcStage}
            style={{ height: `${stageHeight}px` }}
            onPointerDown={handlePointerDown}
            onPointerUp={handlePointerUp}
          >
            {communityData.slides.map((slide, idx) => {
              let offset = idx - activeIndex;
              if (offset > total / 2) offset -= total;
              if (offset < -total / 2) offset += total;

              const absOffset = Math.abs(offset);
              const isVisible = absOffset <= 2;
              const sign = offset < 0 ? -1 : 1;
              const clamped = Math.min(absOffset, 2);
              const translateX = absOffset === 0 ? 0 : sign * xDist[clamped];
              const translateY = yOffsets[clamped];
              const scale = scales[clamped];
              const rotate = offset * 3;
              const zIndex = 5 - absOffset;
              const opacity = isVisible ? 1 : 0;

              return (
                <button
                  key={slide.id}
                  type="button"
                  aria-label={slide.label}
                  aria-hidden={!isVisible}
                  tabIndex={isVisible ? 0 : -1}
                  onClick={() => setActiveIndex(idx)}
                  className={styles.photoCard}
                  style={{
                    width: `${cardWidth}px`,
                    height: `${cardHeight}px`,
                    marginLeft: `${-cardWidth / 2}px`,
                    marginTop: `${-cardHeight / 2}px`,
                    backgroundImage: `url(${slide.image})`,
                    zIndex,
                    opacity,
                    pointerEvents: isVisible ? "auto" : "none",
                    transform: `translateX(${translateX}px) translateY(${translateY}px) scale(${scale}) rotate(${rotate}deg)`,
                  }}
                />
              );
            })}
          </div>

          <div className={styles.controlsRow}>
            <button
              type="button"
              aria-label="Previous event"
              onClick={prev}
              className={styles.navBtn}
            >
              <img src={communityData.prevIcon} alt="" width={14} height={14} />
            </button>

            <span className={`type-h6 ${styles.activeLabel}`} aria-live="polite">
              {current.label}
            </span>

            <button
              type="button"
              aria-label="Next event"
              onClick={next}
              className={styles.navBtn}
            >
              <img src={communityData.nextIcon} alt="" width={14} height={14} />
            </button>
          </div>
        </RevealBlock>

        <Link href={communityData.ctaHref} className="btn-primary-pill type-btn-lg">
          {communityData.ctaLabel}
        </Link>
      </div>
    </section>
  );
}
