"use client";

import React, { useEffect, useRef, useState } from "react";
import styles from "./MotionPrimitives.module.css";

/**
 * Shared one-shot IntersectionObserver hook mirroring Framer's onInView (once) behavior.
 */
export function useInViewOnce<T extends HTMLElement>(
  threshold = 0.15
): [React.RefObject<T | null>, boolean] {
  const ref = useRef<T | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || visible) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      setVisible(true);
      return;
    }

    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.95) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting || entry.boundingClientRect.top < window.innerHeight) {
            setVisible(true);
            observer.disconnect();
            break;
          }
        }
      },
      { threshold }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold, visible]);

  return [ref, visible];
}

interface WordRevealProps {
  as?: "h1" | "h2" | "h3";
  lines: string[];
  className?: string;
  id?: string;
  staggerMs?: number;
  immediate?: boolean;
}

/**
 * Word-by-word spring reveal matching Framer's jl preset:
 * initial opacity 0.001, translateY(10px), 45ms word stagger, 0.4s spring curve.
 */
export function WordReveal({
  as = "h2",
  lines,
  className = "",
  id,
  staggerMs = 45,
  immediate = false,
}: WordRevealProps) {
  const [ref, inView] = useInViewOnce<HTMLHeadingElement>(0.15);
  const [mounted, setMounted] = useState(!immediate);

  useEffect(() => {
    if (!immediate) return;
    const frame = requestAnimationFrame(() => setMounted(true));
    return () => cancelAnimationFrame(frame);
  }, [immediate]);

  const isShown = immediate ? mounted : inView;
  const Tag = as;
  let globalWordIdx = 0;

  return (
    <Tag ref={ref} id={id} className={className}>
      {lines.map((line, lineIdx) => {
        const words = line.trim().split(/\s+/);
        return (
          <React.Fragment key={lineIdx}>
            {lineIdx > 0 && <br />}
            {words.map((word, wordIdx) => {
              const idx = globalWordIdx++;
              return (
                <React.Fragment key={`${lineIdx}-${wordIdx}`}>
                  {wordIdx > 0 && " "}
                  <span
                    className={`${styles.word} ${isShown ? styles.wordVisible : ""}`}
                    style={{ transitionDelay: `${idx * staggerMs}ms` }}
                  >
                    {word}
                  </span>
                </React.Fragment>
              );
            })}
          </React.Fragment>
        );
      })}
    </Tag>
  );
}

interface RevealBlockProps {
  children: React.ReactNode;
  className?: string;
  delayMs?: number;
}

/**
 * Container entrance matching Framer's Ml/Pl preset:
 * opacity 0, translateY(26px) -> opacity 1, translateY(0) on scroll.
 */
export function RevealBlock({ children, className = "", delayMs = 0 }: RevealBlockProps) {
  const [ref, inView] = useInViewOnce<HTMLDivElement>(0.1);

  return (
    <div
      ref={ref}
      className={`${styles.revealBlock} ${inView ? styles.revealBlockVisible : ""} ${className}`}
      style={{ transitionDelay: `${delayMs}ms` }}
    >
      {children}
    </div>
  );
}
