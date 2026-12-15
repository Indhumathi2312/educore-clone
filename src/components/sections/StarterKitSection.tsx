"use client";

import React, { useState, useRef } from "react";
import { starterKitData } from "@/data/extras";
import { CheckBoxIcon } from "@/components/icons/EducoreIcons";
import { WordReveal, RevealBlock } from "@/components/motion/MotionPrimitives";
import styles from "./StarterKitSection.module.css";

export function StarterKitSection() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubmitted(true);
  };

  return (
    <section id="section-starter-kit" className={styles.section}>
      <div className={styles.panel}>
        <div className={styles.header}>
          <span className="section-pill section-pill--cyan">{starterKitData.pill}</span>
          <WordReveal
            as="h2"
            lines={starterKitData.headingLines}
            className={`type-h2 ${styles.heading}`}
          />
        </div>

        <RevealBlock className={styles.row}>
          {/* Left: Dark Offer Card */}
          <div className={styles.cardOffer}>
            <div className={styles.offerTop}>
              <div className={styles.offerMeta}>
                <span className="section-pill section-pill--dark">
                  {starterKitData.offerBadge}
                </span>
                <p className={`type-body ${styles.offerDesc}`}>
                  {starterKitData.offerDescription}
                </p>
              </div>

              <button
                type="button"
                className={styles.playBtn}
                onClick={() => dialogRef.current?.showModal()}
              >
                <span className={styles.playDesktop}>{starterKitData.playDesktopLabel}</span>
                <span className={styles.playMobile}>{starterKitData.playMobileLabel}</span>
              </button>
            </div>

            <div className={styles.ebookRow}>
              <div className={styles.ebookWrap}>
                <img
                  src={starterKitData.ebookImage}
                  alt="The UI/UX Starter Kit 52-page ebook cover"
                  width={210}
                  height={300}
                  className={styles.ebookImg}
                />
                <div className={styles.ebookShadow} aria-hidden="true" />
              </div>

              <p className={styles.editionText}>
                {starterKitData.editionLines[0]}
                <br />
                {starterKitData.editionLines[1]}
              </p>
            </div>
          </div>

          {/* Right: Light Grey Signup Card */}
          <div className={styles.cardSignup}>
            <img
              src={starterKitData.signupDecoration}
              alt=""
              width={440}
              height={440}
              className={styles.signupDec}
            />

            <div className={styles.signupInner}>
              <ul className={styles.checklist}>
                {starterKitData.checklist.map((item) => (
                  <li key={item} className={styles.checkItem}>
                    <span className={styles.checkPill}>
                      <CheckBoxIcon size={14} color="#0f0f0f" />
                    </span>
                    <span className="type-body-sm" style={{ color: "var(--token-dark)" }}>
                      {item}
                    </span>
                  </li>
                ))}
              </ul>

              <div className={styles.divider} />

              {submitted ? (
                <div className={styles.successBox} role="status" aria-live="polite">
                  <p className="type-h6" style={{ color: "var(--token-dark)" }}>
                    Starter Kit sent!
                  </p>
                  <p className="type-body-sm" style={{ color: "var(--token-text-secondary)" }}>
                    Check <strong>{email}</strong> for your 52-page PDF, Figma starter file, and 10-minute video link.
                  </p>
                  <button
                    type="button"
                    className={styles.resetLink}
                    onClick={() => {
                      setSubmitted(false);
                      setEmail("");
                    }}
                  >
                    Send to another email
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className={styles.form}>
                  <label htmlFor="starter-kit-email" className="visually-hidden">
                    Email address
                  </label>
                  <input
                    id="starter-kit-email"
                    type="email"
                    required
                    autoComplete="email"
                    inputMode="email"
                    placeholder={starterKitData.emailPlaceholder}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className={styles.emailInput}
                  />

                  <div className={styles.submitRow}>
                    <button type="submit" className={`btn-primary-pill type-btn-lg ${styles.submitBtn}`}>
                      {starterKitData.submitLabel}
                    </button>
                    <p className={`type-body-sm ${styles.formHint}`}>
                      {starterKitData.footerText}
                    </p>
                  </div>
                </form>
              )}
            </div>
          </div>
        </RevealBlock>
      </div>

      {/* Native Accessible Video Training Modal Dialog */}
      <dialog ref={dialogRef} className={styles.dialog} aria-labelledby="training-modal-title">
        <div className={styles.dialogContent}>
          <div className={styles.dialogHeader}>
            <span className="section-pill section-pill--dark">10-Minute Video Training</span>
            <button
              type="button"
              className={styles.dialogCloseBtn}
              aria-label="Close video training preview"
              onClick={() => dialogRef.current?.close()}
            >
              ✕
            </button>
          </div>

          <h3 id="training-modal-title" className="type-h5" style={{ color: "var(--token-white)" }}>
            {starterKitData.videoTraining.title}
          </h3>

          <div className={styles.videoPreviewBox}>
            <p className="type-body" style={{ color: "var(--token-white-70)" }}>
              Training Chapters Included
            </p>
            <ul className={styles.chapterList}>
              {starterKitData.videoTraining.chapters.map((ch) => (
                <li key={ch.time} className={styles.chapterItem}>
                  <span className={styles.chapterTime}>{ch.time}</span>
                  <span className="type-body-sm" style={{ color: "var(--token-white)" }}>
                    {ch.title}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className={styles.dialogFooter}>
            <button
              type="button"
              className="btn-white-pill type-btn-sm"
              onClick={() => dialogRef.current?.close()}
            >
              Get full video via email
            </button>
          </div>
        </div>
      </dialog>
    </section>
  );
}
