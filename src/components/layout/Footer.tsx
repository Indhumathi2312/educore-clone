"use client";

import React from "react";
import Link from "next/link";
import { siteConfig } from "@/data/site";
import { FooterBadgeIcon, MadeByWordmark } from "@/components/icons/EducoreIcons";
import { WordReveal } from "@/components/motion/MotionPrimitives";
import styles from "./Footer.module.css";

export function Footer() {
  const { footer, studentAvatars, tagline, logoFooter } = siteConfig;

  return (
    <footer className={styles.footer}>
      {/* Dotted background with radial fade */}
      <div className={styles.bgWrapper} aria-hidden="true">
        <div className={styles.dottedGrid}>
          <img src={footer.decorations.dotsBg} alt="" className={styles.dotTile} />
          <img src={footer.decorations.dotsBg} alt="" className={styles.dotTile} />
          <img src={footer.decorations.dotsBg} alt="" className={styles.dotTile} />
          <img src={footer.decorations.dotsBg} alt="" className={styles.dotTile} />
        </div>
        <div className={styles.radialFade} />
      </div>

      <div className={styles.inner}>
        {/* CTA Block */}
        <div className={styles.ctaSection}>
          <div className={styles.ctaHeadingGroup}>
            <div className={styles.badgeWrap}>
              <FooterBadgeIcon />
            </div>

            <WordReveal
              as="h2"
              lines={[footer.ctaHeading]}
              className={`type-h2 ${styles.ctaHeading}`}
            />

            <img
              src={footer.decorations.green}
              alt=""
              width={136}
              height={136}
              className={styles.decGreen}
            />
            <img
              src={footer.decorations.orange}
              alt=""
              width={85}
              height={85}
              className={styles.decOrange}
            />
          </div>

          <p className={`type-body ${styles.ctaSubtext}`}>{footer.ctaSubtext}</p>

          <div className={styles.ctaButtons}>
            <Link href={footer.ctaPrimary.href} className="btn-primary-pill type-btn-lg">
              {footer.ctaPrimary.label}
            </Link>
            <Link href={footer.ctaSecondary.href} className="btn-secondary-pill type-btn-lg">
              {footer.ctaSecondary.label}
            </Link>
          </div>
        </div>

        {/* Columns */}
        <div className={styles.columns}>
          <div className={styles.brandCol}>
            <Link href="/" className={styles.brandLogo}>
              <img src={logoFooter} alt={siteConfig.brandName} width={120} height={32} />
            </Link>
            <p className={`type-body-sm ${styles.brandDesc}`}>{tagline}</p>
          </div>

          <div className={styles.linkCols}>
            <div className={styles.linkCol}>
              <p className={`type-body ${styles.colHeading}`}>Site map</p>
              <ul className={styles.linkList}>
                {footer.sitemapLinks.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className={`type-body-sm ${styles.footerLink}`}>
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className={styles.linkCol}>
              <p className={`type-body ${styles.colHeading}`}>Legal</p>
              <ul className={styles.linkList}>
                {footer.legalLinks.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className={`type-body-sm ${styles.footerLink}`}>
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className={styles.socialCol}>
            <div className={styles.socialsRow}>
              {footer.socials.map((s) => (
                <a
                  key={s.name}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.socialBtn}
                  aria-label={s.name}
                >
                  <img src={s.icon} alt="" width={18} height={18} />
                </a>
              ))}
            </div>

            <div className={styles.studentsCtaBox}>
              <div className={styles.avatarRow}>
                <div className={styles.avatarStack}>
                  {studentAvatars.map((av, idx) => (
                    <div key={idx} className={styles.avatarCircle}>
                      <img src={av.src} alt={av.alt} width={36} height={36} />
                    </div>
                  ))}
                </div>
                <div className={styles.studentCount}>
                  <span className="type-body-sm" style={{ color: "var(--token-dark)" }}>
                    Join <strong>4,000+</strong> students
                  </span>
                </div>
              </div>

              <Link href={footer.ctaPrimary.href} className={`btn-secondary-pill type-btn-lg ${styles.fullWidthBtn}`}>
                {footer.ctaPrimary.label}
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className={styles.bottomBar}>
          <p className={`type-body-sm ${styles.copyright}`}>{footer.copyright}</p>
          <p className={`type-body-sm ${styles.rights}`}>{footer.rights}</p>
          <div className={styles.madeBy}>
            <span className="type-body-sm" style={{ color: "var(--token-text-subtle)" }}>
              made by
            </span>
            <a
              href={footer.madeByHref}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Omakase"
              className={styles.madeByLink}
            >
              <MadeByWordmark />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
