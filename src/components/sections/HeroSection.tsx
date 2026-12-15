"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { heroData } from "@/data/hero";
import {
  MonitorIcon,
  HandIcon,
  CertificateIcon,
  EarningPulseIcon,
  InfoCircleIcon,
  ArrowUpGreenIcon,
  SparklineChart,
} from "@/components/icons/EducoreIcons";
import { WordReveal, RevealBlock } from "@/components/motion/MotionPrimitives";
import styles from "./HeroSection.module.css";

function ChipIcon({ type }: { type: "online" | "hands-on" | "certificate" }) {
  if (type === "online") return <MonitorIcon size={14} color="#0f0f0f" />;
  if (type === "hands-on") return <HandIcon size={14} color="#0f0f0f" />;
  return <CertificateIcon size={14} color="#0f0f0f" />;
}

const CHIP_TILE_COLORS: Record<"online" | "hands-on" | "certificate", string> = {
  online: "var(--token-pink)",
  "hands-on": "var(--token-cyan)",
  certificate: "var(--token-yellow)",
};

export function HeroSection() {
  const heroRef = useRef<HTMLElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const repeatedChips = [...heroData.chips, ...heroData.chips, ...heroData.chips, ...heroData.chips];

  useEffect(() => {
    const prefersReduced = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const onScroll = () => {
      const el = heroRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const total = Math.max(el.offsetHeight - 200, 1);
      const ratio = Math.min(Math.max(-rect.top / total, 0), 1);
      setScrollProgress(ratio);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Framer __framer__transformTargets: badge y 0 -> 400, earning card y 0 -> 680
  const badgeY = Math.round(scrollProgress * 400);
  const earningY = Math.round(scrollProgress * 640);

  return (
    <section ref={heroRef} id="hero" className={styles.hero}>
      {/* Dotted background with radial white fade */}
      <div className={styles.bgWrapper} aria-hidden="true">
        <div className={styles.dottedGrid}>
          <img src={heroData.dotsBg} alt="" className={styles.dotTile} />
          <img src={heroData.dotsBg} alt="" className={styles.dotTile} />
          <img src={heroData.dotsBg} alt="" className={styles.dotTile} />
          <img src={heroData.dotsBg} alt="" className={styles.dotTile} />
        </div>
        <div className={styles.radialFade} />
      </div>

      <div className={styles.contentWrapper}>
        <img
          src={heroData.floatingBadgeImage}
          alt=""
          width={290}
          height={290}
          className={styles.floatingBadge}
          style={{ transform: `translate3d(0, ${badgeY}px, 0)` }}
        />

        {/* Hero Top Text + CTAs */}
        <div className={styles.heroTop}>
          <div className={styles.headlineGroup}>
            <div className={styles.pillRow}>
              <span className={styles.newBadge}>{heroData.pillBadge}</span>
              <span className={styles.pillOpenText}>{heroData.pillText}</span>
            </div>

            <WordReveal
              as="h1"
              lines={[heroData.titleLine1, heroData.titleLine2]}
              className={`type-h1 ${styles.title}`}
              immediate
            />

            <p className={`type-body-lg ${styles.subtitle}`}>{heroData.subtitle}</p>
          </div>

          <div className={styles.ctas}>
            <Link href={heroData.primaryCta.href} className="btn-primary-pill type-btn-lg">
              {heroData.primaryCta.label}
            </Link>
            <Link href={heroData.secondaryCta.href} className="btn-secondary-pill type-btn-lg">
              {heroData.secondaryCta.label}
            </Link>
          </div>

          {/* Feature Chips Marquee */}
          <div className={styles.chipsMask} aria-label="Course highlights">
            <div className="animate-marquee-slow">
              <div className={styles.chipsTrack}>
                {repeatedChips.map((chip, idx) => (
                  <div key={`${chip.id}-${idx}`} className={styles.chip}>
                    <div
                      className={styles.chipIconTile}
                      style={{ backgroundColor: CHIP_TILE_COLORS[chip.icon] }}
                    >
                      <ChipIcon type={chip.icon} />
                    </div>
                    <span className="type-body-sm" style={{ color: "var(--token-dark)" }}>
                      {chip.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Hero Dashboard Preview + Floating Earning Card */}
        <RevealBlock className={styles.showcaseWrap}>
          <div className={styles.dashboardFrame}>
            <img
              src={heroData.dashboardImage}
              alt="Educore UI design course dashboard interface"
              width={2596}
              height={1694}
              fetchPriority="high"
              className={styles.dashboardImg}
            />
          </div>

          <div
            className={styles.earningCard}
            aria-label="Earning growth overview card"
            style={{ transform: `translate3d(0, ${earningY}px, 0)` }}
          >
            <div className={styles.earningCardInner}>
              <div className={styles.earningIconCircle}>
                <EarningPulseIcon />
              </div>

              <div className={styles.earningBody}>
                <div className={styles.earningMeta}>
                  <div className={styles.earningTitleRow}>
                    <span className={styles.earningLabel}>{heroData.earningCard.label}</span>
                    <InfoCircleIcon />
                  </div>
                  <div className={styles.earningValue}>{heroData.earningCard.value}</div>
                  <div className={styles.earningDeltaRow}>
                    <span className={styles.deltaBadge}>
                      <ArrowUpGreenIcon />
                      <span className={styles.deltaPercent}>{heroData.earningCard.delta}</span>
                    </span>
                    <span className={styles.deltaPeriod}>{heroData.earningCard.period}</span>
                  </div>
                </div>

                <div className={styles.sparklineWrap}>
                  <SparklineChart />
                </div>
              </div>
            </div>
          </div>
        </RevealBlock>
      </div>
    </section>
  );
}
