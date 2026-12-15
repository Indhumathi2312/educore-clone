"use client";

import React, { useState } from "react";
import Link from "next/link";
import { curriculumData } from "@/data/curriculum";
import { siteConfig } from "@/data/site";
import {
  MinusIcon,
  PlusIcon,
  CheckBoxIcon,
  ClockIcon,
  TimerIcon,
  BookIcon,
  ScreenStatIcon,
  StarIcon,
} from "@/components/icons/EducoreIcons";
import { WordReveal, RevealBlock } from "@/components/motion/MotionPrimitives";
import styles from "./CurriculumSection.module.css";

function StatBoxIcon({ icon }: { icon: "clock" | "book" | "screen" }) {
  if (icon === "clock") return <TimerIcon size={20} color="#0f0f0f" />;
  if (icon === "book") return <BookIcon size={20} color="#0f0f0f" />;
  return <ScreenStatIcon size={20} color="#0f0f0f" />;
}

export function CurriculumSection() {
  const [openId, setOpenId] = useState<string>(curriculumData.modules[0].id);

  const toggleModule = (id: string) => {
    setOpenId((prev) => (prev === id ? "" : id));
  };

  return (
    <section id="curriculum" className={styles.section}>
      <div className={styles.panel}>
        <div className={styles.headingGroup}>
          <span className="section-pill section-pill--dark">{curriculumData.pill}</span>
          <WordReveal
            as="h2"
            lines={[curriculumData.heading]}
            className={`type-h2 ${styles.heading}`}
          />
        </div>

        <RevealBlock className={styles.columns}>
          {/* Left: 6 Curriculum Modules Accordion */}
          <div className={styles.modulesCol}>
            {curriculumData.modules.map((mod) => {
              const isOpen = openId === mod.id;
              return (
                <div key={mod.id} className={styles.moduleCard}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`module-panel-${mod.id}`}
                    onClick={() => toggleModule(mod.id)}
                    className={styles.moduleHeader}
                  >
                    <div className={styles.moduleTitleRow}>
                      <span className={`type-h6 ${styles.moduleTitle}`}>
                        {mod.title}
                      </span>
                      <span className={styles.toggleIconBox} aria-hidden="true">
                        {isOpen ? (
                          <MinusIcon size={16} color="#ffffff" />
                        ) : (
                          <PlusIcon size={16} color="#ffffff" />
                        )}
                      </span>
                    </div>
                    <span className={`type-body-sm ${styles.moduleMeta}`}>
                      {mod.meta}
                    </span>
                  </button>

                  <div
                    id={`module-panel-${mod.id}`}
                    aria-hidden={!isOpen}
                    className={`${styles.accordionBody} ${isOpen ? styles.accordionBodyOpen : ""}`}
                  >
                    <div className={styles.accordionInner}>
                      <div className={styles.lessonsList}>
                        {mod.lessons.map((lesson, idx) => (
                          <div key={idx} className={styles.lessonRow}>
                            <div className={styles.lessonCheck}>
                              <CheckBoxIcon size={14} color="#ffffff" />
                            </div>
                            <div className={styles.lessonContent}>
                              <span className={`type-body ${styles.lessonTitle}`}>
                                {lesson.title}
                              </span>
                              <span className={styles.lessonDuration}>
                                <ClockIcon size={12} color="#878787" />
                                <span>{lesson.duration}</span>
                              </span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right: Sticky About the Course Summary Card */}
          <aside className={styles.aboutCard}>
            <div className={styles.aboutTop}>
              <span className={styles.aboutPill}>{curriculumData.aboutCard.badge}</span>
              <h4 className={`type-h4 ${styles.aboutHeading}`}>
                {curriculumData.aboutCard.heading}
              </h4>
              <p className={`type-body ${styles.aboutDesc}`}>
                {curriculumData.aboutCard.description}
              </p>
            </div>

            <div className={styles.statsWrap}>
              {/* Full-width top stat */}
              <div className={styles.statBox}>
                <div className={styles.statText}>
                  <span className="type-h6">{curriculumData.aboutCard.stats[0].value}</span>
                  <span className="type-body-sm" style={{ color: "var(--token-text-body)" }}>
                    {curriculumData.aboutCard.stats[0].label}
                  </span>
                </div>
                <div className={styles.statIconWrap}>
                  <StatBoxIcon icon={curriculumData.aboutCard.stats[0].icon} />
                </div>
              </div>

              {/* 2-up stats row */}
              <div className={styles.statsRow}>
                {curriculumData.aboutCard.stats.slice(1).map((stat) => (
                  <div key={stat.label} className={styles.statBox}>
                    <div className={styles.statText}>
                      <span className="type-h6">{stat.value}</span>
                      <span className="type-body-sm" style={{ color: "var(--token-text-body)" }}>
                        {stat.label}
                      </span>
                    </div>
                    <div className={styles.statIconWrap}>
                      <StatBoxIcon icon={stat.icon} />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <Link
              href={curriculumData.aboutCard.cta.href}
              className={`btn-primary-pill type-btn-lg ${styles.enrollFullBtn}`}
            >
              {curriculumData.aboutCard.cta.label}
            </Link>

            <div className={styles.divider} />

            {/* Rating & Avatar Stack */}
            <div className={styles.reviewBadge}>
              <div className={styles.avatarStack}>
                {siteConfig.studentAvatars.map((av, i) => (
                  <div key={i} className={styles.avatarCircle}>
                    <img src={av.src} alt={av.alt} width={36} height={36} />
                  </div>
                ))}
              </div>

              <div className={styles.ratingCol}>
                <div className={styles.ratingRow}>
                  <span className="type-body-sm" style={{ fontWeight: 700, color: "var(--token-dark)" }}>
                    {curriculumData.aboutCard.rating}
                  </span>
                  <div className={styles.starsRow}>
                    {Array.from({ length: 5 }).map((_, i) => (
                      <StarIcon key={i} size={12} color="#ff6836" />
                    ))}
                  </div>
                </div>
                <span className="type-body-sm" style={{ color: "var(--token-text-secondary)" }}>
                  {curriculumData.aboutCard.ratingSubtext}
                </span>
              </div>
            </div>
          </aside>
        </RevealBlock>
      </div>
    </section>
  );
}
