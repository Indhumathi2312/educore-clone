"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { siteConfig } from "@/data/site";
import styles from "./Navbar.module.css";

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <header className={styles.topBars}>
      <a href="#main-content" className="skip-link visually-hidden">
        Skip to main content
      </a>

      {/* Purple Announcement Bar */}
      <Link href={siteConfig.announcement.href} className={styles.announcementBar}>
        <span className={styles.announcementText}>{siteConfig.announcement.message}</span>
      </Link>

      {/* Desktop & Tablet Navigation */}
      <nav aria-label="Primary" className={styles.desktopNav}>
        <div className={styles.navInner}>
          <Link href="/" className={styles.logoLink}>
            <img
              src={siteConfig.logoLight}
              alt=""
              width={24}
              height={24}
              className={styles.logoMark}
            />
            <span className="type-h6">{siteConfig.brandName}</span>
          </Link>

          <ul className={`${styles.navList} sibling-fade-group`}>
            {siteConfig.navLinks.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className={`${styles.navLink} sibling-fade-link`}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className={styles.actions}>
            <Link
              href={siteConfig.primaryCta.href}
              className="btn-secondary-pill btn-primary-pill--sm type-btn-sm"
            >
              {siteConfig.primaryCta.label}
            </Link>
          </div>
        </div>
      </nav>

      {/* Mobile Floating Collapsed Pill Navigation */}
      <nav aria-label="Mobile Primary" className={styles.mobileNavWrap}>
        <div className={styles.mobilePill}>
          <Link href="/" className={styles.mobileLogoLink} onClick={() => setMenuOpen(false)}>
            <img
              src={siteConfig.logoCollapsed}
              alt={siteConfig.brandName}
              width={90}
              height={24}
            />
          </Link>

          <div className={styles.mobileActions}>
            <button
              type="button"
              className={styles.hamburgerBtn}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
              onClick={() => setMenuOpen((prev) => !prev)}
            >
              <span className={`${styles.line} ${menuOpen ? styles.lineTopOpen : ""}`} />
              <span className={`${styles.line} ${menuOpen ? styles.lineBottomOpen : ""}`} />
            </button>
          </div>
        </div>

        {menuOpen && (
          <div id="mobile-nav-drawer" className={styles.mobileDrawer}>
            <div className={styles.drawerSection}>
              <p className={styles.drawerLabel}>Menu</p>
              <ul className={styles.drawerList}>
                {siteConfig.navLinks.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className={styles.drawerLink}
                      onClick={() => setMenuOpen(false)}
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className={styles.drawerDivider} />

            <div className={styles.drawerSection}>
              <p className={styles.drawerLabel}>Socials</p>
              <div className={styles.drawerSocials}>
                {siteConfig.footer.socials.map((s) => (
                  <a
                    key={s.name}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.drawerSocialBtn}
                    aria-label={s.name}
                  >
                    <img src={s.icon} alt="" width={16} height={16} />
                  </a>
                ))}
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
