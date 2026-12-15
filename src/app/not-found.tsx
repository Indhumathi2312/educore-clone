import React from "react";
import Link from "next/link";
import styles from "@/components/sections/Subpage.module.css";

export default function NotFound() {
  return (
    <section className={styles.wrapper}>
      <div className={styles.notFoundBox}>
        <span className="section-pill section-pill--light">404</span>
        <h1 className="type-h2">Page not found</h1>
        <p className="type-body-lg" style={{ color: "var(--token-text-body)" }}>
          The page you were looking for doesn’t exist. You may have mistyped the address or the page may have been moved.
        </p>
        <Link href="/" className="btn-primary-pill type-btn-lg">
          Back to home
        </Link>
      </div>
    </section>
  );
}
