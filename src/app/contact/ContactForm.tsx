"use client";

import React, { useState } from "react";
import { contactPageData } from "@/data/extras";
import styles from "@/components/sections/Subpage.module.css";

export function ContactForm({ initialPlan }: { initialPlan?: string }) {
  const matchedTrack = contactPageData.tracks.find((t) => t.id === initialPlan);
  const initialSubject = matchedTrack
    ? `Enrollment inquiry: ${matchedTrack.label}`
    : "";

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState(initialSubject);
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!firstName.trim() || !email.trim()) return;
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className={styles.formCard} role="status" aria-live="polite">
        <span className="section-pill section-pill--lime" style={{ alignSelf: "flex-start" }}>
          Message Sent
        </span>
        <h3 className="type-h4">Thanks for reaching out, {firstName}!</h3>
        <p className="type-body" style={{ color: "var(--token-text-secondary)" }}>
          We received your message and will reply to <strong>{email}</strong> as
          soon as possible, typically within 24 hours.
        </p>
        <button
          type="button"
          className="btn-primary-pill type-btn-sm"
          style={{ alignSelf: "flex-start" }}
          onClick={() => setSubmitted(false)}
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className={styles.formCard}>
      <div className={styles.nameRow}>
        <div className={styles.field}>
          <label htmlFor="contact-first-name" className={styles.label}>
            First name
          </label>
          <input
            id="contact-first-name"
            type="text"
            required
            autoComplete="given-name"
            placeholder="First name"
            value={firstName}
            onChange={(e) => setFirstName(e.target.value)}
            className={styles.input}
          />
        </div>

        <div className={styles.field}>
          <label htmlFor="contact-last-name" className={styles.label}>
            Last name
          </label>
          <input
            id="contact-last-name"
            type="text"
            required
            autoComplete="family-name"
            placeholder="Last name"
            value={lastName}
            onChange={(e) => setLastName(e.target.value)}
            className={styles.input}
          />
        </div>
      </div>

      <div className={styles.field}>
        <label htmlFor="contact-email" className={styles.label}>
          Email
        </label>
        <input
          id="contact-email"
          type="email"
          required
          autoComplete="email"
          inputMode="email"
          placeholder="you@domain.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className={styles.input}
        />
      </div>

      <div className={styles.field}>
        <label htmlFor="contact-subject" className={styles.label}>
          Subject
        </label>
        <input
          id="contact-subject"
          type="text"
          required
          placeholder="Enrollment, curriculum, or team training"
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          className={styles.input}
        />
      </div>

      <div className={styles.field}>
        <label htmlFor="contact-message" className={styles.label}>
          How can I help?
        </label>
        <textarea
          id="contact-message"
          placeholder="Tell us what you’re looking for..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className={styles.textarea}
        />
      </div>

      <button type="submit" className="btn-primary-pill type-btn-lg">
        Send message
      </button>
    </form>
  );
}
