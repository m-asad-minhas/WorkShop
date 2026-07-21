"use client";

import { useState } from "react";
import styles from "./ReviewForm.module.css";

const labels: Record<number, string> = {
  1: "Poor",
  2: "Fair",
  3: "Good",
  4: "Very Good",
  5: "Excellent",
};

export default function ReviewForm({ onReviewAdded }: { onReviewAdded: (review: any) => void }) {
  const [name, setName] = useState("");
  const [rating, setRating] = useState(0);
  const [hovered, setHovered] = useState(0);
  const [text, setText] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (rating === 0) return;
    setIsSubmitting(true);

    try {
      const res = await fetch("/api/reviews", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, rating, text }),
      });

      if (res.ok) {
        const data = await res.json();
        onReviewAdded(data.review);
        setName("");
        setRating(0);
        setText("");
        setSubmitted(true);
        setTimeout(() => setSubmitted(false), 4000);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsSubmitting(false);
    }
  };

  const activeRating = hovered || rating;

  return (
    <div className={`glass ${styles.formWrapper}`}>
      <div className={styles.formHeader}>
        <h3>Share Your Experience</h3>
        <p>Your feedback helps us craft better spaces.</p>
      </div>

      {submitted ? (
        <div className={styles.successState}>
          <div className={styles.successIcon}>✓</div>
          <h4>Thank you for your review!</h4>
          <p>Your testimonial has been posted successfully.</p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className={styles.form}>
          <div className={styles.inputGroup}>
            <label htmlFor="reviewer-name">Your Name</label>
            <input
              id="reviewer-name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Sarah Johnson"
              required
            />
          </div>

          <div className={styles.inputGroup}>
            <label>Your Rating</label>
            <div className={styles.starsContainer}>
              <div className={styles.stars}>
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    className={`${styles.star} ${activeRating >= star ? styles.starActive : ""}`}
                    onMouseEnter={() => setHovered(star)}
                    onMouseLeave={() => setHovered(0)}
                    onClick={() => setRating(star)}
                    aria-label={`Rate ${star} out of 5`}
                  >
                    ★
                  </button>
                ))}
              </div>
              {activeRating > 0 && (
                <span className={styles.ratingLabel}>{labels[activeRating]}</span>
              )}
            </div>
          </div>

          <div className={styles.inputGroup}>
            <label htmlFor="reviewer-text">Your Review</label>
            <textarea
              id="reviewer-text"
              rows={4}
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Tell us about your experience with our design services..."
              required
            />
            <span className={styles.charCount}>{text.length} / 500</span>
          </div>

          <button
            type="submit"
            className={`btn btn-primary ${styles.submitBtn}`}
            disabled={isSubmitting || rating === 0}
          >
            {isSubmitting ? (
              <span className={styles.loadingDots}>Submitting<span>.</span><span>.</span><span>.</span></span>
            ) : (
              "Submit Review"
            )}
          </button>

          {rating === 0 && (
            <p className={styles.ratingHint}>Please select a star rating to continue.</p>
          )}
        </form>
      )}
    </div>
  );
}
