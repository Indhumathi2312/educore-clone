import React from "react";
import { statsData } from "@/data/pricing";
import {
  UpgradeMonitorIcon,
  BookIcon,
  VideoStatIcon,
  TimerIcon,
  InfinityStatIcon,
} from "@/components/icons/EducoreIcons";
import { WordReveal, RevealBlock } from "@/components/motion/MotionPrimitives";
import styles from "./StatsSection.module.css";

function StatCardIcon({
  type,
}: {
  type: "exercises" | "videos" | "hours" | "lifetime";
}) {
  if (type === "exercises") return <BookIcon size={16} color="#0f0f0f" />;
  if (type === "videos") return <VideoStatIcon size={16} color="#0f0f0f" />;
  if (type === "hours") return <TimerIcon size={16} color="#0f0f0f" />;
  return <InfinityStatIcon size={16} color="#0f0f0f" />;
}

const STAT_TILE_BG: Record<"exercises" | "videos" | "hours" | "lifetime", string> = {
  exercises: "var(--token-white)",
  videos: "var(--token-cyan)",
  hours: "var(--token-pink)",
  lifetime: "var(--token-surface-muted)",
};

export function StatsSection() {
  return (
    <section id="stats" className={styles.section}>
      <div className={styles.inner}>
        <div className={styles.header}>
          <div className="icon-badge-dark">
            <UpgradeMonitorIcon size={16} color="#ffffff" />
          </div>
          <WordReveal
            as="h2"
            lines={[statsData.heading]}
            className={`type-h2 ${styles.heading}`}
          />
        </div>

        <RevealBlock className={styles.cardsGrid}>
          {statsData.cards.map((card) => (
            <article key={card.id} className={styles.statCard}>
              <div
                className={styles.statIconTile}
                style={{ backgroundColor: STAT_TILE_BG[card.icon] }}
              >
                <StatCardIcon type={card.icon} />
              </div>

              <div className={styles.cardText}>
                <h5 className="type-h5" style={{ textAlign: "center", color: "var(--token-dark)" }}>
                  {card.value}
                </h5>
                <p className="type-body" style={{ textAlign: "center", color: "var(--token-text-body)" }}>
                  {card.label}
                </p>
              </div>
            </article>
          ))}
        </RevealBlock>
      </div>
    </section>
  );
}
