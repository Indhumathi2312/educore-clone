"use client";

import React, { useState, useRef, useEffect } from "react";
import { projectBuildData } from "@/data/showcase";
import { WordReveal } from "@/components/motion/MotionPrimitives";
import styles from "./ProjectBuildSection.module.css";

export function ProjectBuildSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [containerWidth, setContainerWidth] = useState(1160);
  const containerRef = useRef<HTMLDivElement>(null);
  const dragStartX = useRef<number | null>(null);
  const total = projectBuildData.slides.length;

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const update = () => setContainerWidth(el.offsetWidth);
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const isCompact = containerWidth < 600;
  const showSideArrows = containerWidth >= 900;
  const cardWidth = Math.min(720, containerWidth * 0.78);
  const cardHeight = (495 / 880) * cardWidth;
  const spacing = cardWidth * 0.6;
  const stageHeight = cardHeight + 100;

  const goPrev = () => setActiveIndex((i) => Math.max(0, i - 1));
  const goNext = () => setActiveIndex((i) => Math.min(total - 1, i + 1));

  const handlePointerDown = (e: React.PointerEvent) => {
    dragStartX.current = e.clientX;
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    if (dragStartX.current === null) return;
    const diff = e.clientX - dragStartX.current;
    if (diff < -40) goNext();
    else if (diff > 40) goPrev();
    dragStartX.current = null;
  };

  const current = projectBuildData.slides[activeIndex];

  return (
    <section id="project-build" className={styles.section}>
      <div className={styles.inner}>
        <div className={styles.headingGroup}>
          <div className="icon-badge-dark">
            <img src={projectBuildData.icon} alt="" width={16} height={16} />
          </div>
          <WordReveal
            as="h2"
            lines={projectBuildData.headingLines}
            className={`type-h2 ${styles.heading}`}
          />
        </div>

        <div
          ref={containerRef}
          className={styles.sliderWrap}
          style={{ gap: isCompact ? 24 : 40 }}
        >
          <div
            className={styles.stage}
            style={{ height: stageHeight }}
            onPointerDown={handlePointerDown}
            onPointerUp={handlePointerUp}
          >
            <div className={styles.maskStage}>
              {projectBuildData.slides.map((slide, idx) => {
                const offset = idx - activeIndex;
                const absOffset = Math.abs(offset);
                const translateX = offset * spacing;
                const scale =
                  absOffset === 0 ? 1 : Math.max(0.86, 0.94 - (absOffset - 1) * 0.04);
                const opacity =
                  absOffset === 0 ? 1 : Math.max(0.25, 0.6 - (absOffset - 1) * 0.2);
                const zIndex = 10 - absOffset;

                return (
                  <button
                    key={slide.id}
                    type="button"
                    aria-label={slide.title}
                    onClick={() => setActiveIndex(idx)}
                    className={styles.slideCard}
                    style={{
                      width: cardWidth,
                      height: cardHeight,
                      marginLeft: -cardWidth / 2,
                      marginTop: -cardHeight / 2,
                      backgroundImage: `url(${slide.image})`,
                      opacity,
                      zIndex,
                      transform: `translateX(${translateX}px) scale(${scale})`,
                      boxShadow:
                        absOffset === 0 && !isCompact
                          ? "0 16px 40px rgba(0,0,0,0.18), 0 5px 14px rgba(0,0,0,0.08)"
                          : "none",
                    }}
                  />
                );
              })}
            </div>

            {showSideArrows && (
              <>
                <button
                  type="button"
                  aria-label="Previous"
                  onClick={goPrev}
                  disabled={activeIndex === 0}
                  className={`${styles.navBtn} ${styles.prevBtn}`}
                >
                  <img src={projectBuildData.prevIcon} alt="" width={16} height={16} />
                </button>

                <button
                  type="button"
                  aria-label="Next"
                  onClick={goNext}
                  disabled={activeIndex === total - 1}
                  className={`${styles.navBtn} ${styles.nextBtn}`}
                >
                  <img src={projectBuildData.nextIcon} alt="" width={16} height={16} />
                </button>
              </>
            )}
          </div>

          <div className={styles.caption} aria-live="polite">
            <h6 className="type-h6" style={{ color: "var(--token-dark)" }}>
              {current.title}
            </h6>
            <p className={`type-body ${styles.captionDesc}`}>{current.description}</p>
          </div>

          {!showSideArrows && (
            <div className={styles.bottomControls}>
              <button
                type="button"
                aria-label="Previous"
                onClick={goPrev}
                disabled={activeIndex === 0}
                className={styles.navBtnInline}
              >
                <img src={projectBuildData.prevIcon} alt="" width={16} height={16} />
              </button>

              <div className={styles.counterPill}>
                <span>
                  {activeIndex + 1}/{total}
                </span>
              </div>

              <button
                type="button"
                aria-label="Next"
                onClick={goNext}
                disabled={activeIndex === total - 1}
                className={styles.navBtnInline}
              >
                <img src={projectBuildData.nextIcon} alt="" width={16} height={16} />
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
