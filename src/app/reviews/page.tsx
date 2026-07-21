"use client";

import { useEffect, useState } from "react";
import ReviewForm from "@/components/ReviewForm";
import styles from "./page.module.css";
import Image from "next/image";

const STATIC_REVIEWS = [
  { id: "s1", authorName: "Sarah Mitchell", rating: 5, content: "The transformation of our living room was absolutely breathtaking. Every detail was considered — from the furniture placement to the lighting. We couldn't be happier!", createdAt: "2026-06-10T00:00:00Z" },
  { id: "s2", authorName: "James Thornton", rating: 5, content: "Working with Workshop was a seamless experience from start to finish. Our home feels like it was designed for us specifically. Truly bespoke in every sense.", createdAt: "2026-05-22T00:00:00Z" },
  { id: "s3", authorName: "Amelia Chen", rating: 4, content: "Incredibly professional team. They listened to our vision and delivered beyond expectations. The custom furniture piece is a masterwork.", createdAt: "2026-04-14T00:00:00Z" },
];

export default function ReviewsPage() {
  const [reviews, setReviews] = useState<any[]>(STATIC_REVIEWS);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/reviews")
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data) && data.length > 0) {
          setReviews([...data, ...STATIC_REVIEWS]);
        }
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const handleReviewAdded = (newReview: any) => {
    setReviews((prev) => [newReview, ...prev]);
  };

  const avgRating = reviews.length
    ? (reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length).toFixed(1)
    : "5.0";

  return (
    <div className={styles.page}>
      {/* === HERO BANNER === */}
      <div className={styles.heroBanner}>
        <Image
          src="https://images.unsplash.com/photo-1618221195710-dd6b14640fce?auto=format&fit=crop&q=80&w=2000"
          alt="Client testimonials background"
          fill
          style={{ objectFit: "cover", objectPosition: "center 40%" }}
          priority
        />
        <div className={styles.heroBannerOverlay}></div>
        <div className={styles.heroBannerContent}>
          <p className={styles.heroLabel}>Testimonials</p>
          <h1>What Our Clients Say</h1>
          <div className={styles.heroStats}>
            <div className={styles.heroStat}>
              <span className={styles.heroStatNum}>{avgRating}</span>
              <div className={styles.heroStars}>
                {"★★★★★"}
              </div>
            </div>
            <div className={styles.heroStatDivider}></div>
            <div className={styles.heroStat}>
              <span className={styles.heroStatNum}>{reviews.length}+</span>
              <span className={styles.heroStatLabel}>Happy Clients</span>
            </div>
            <div className={styles.heroStatDivider}></div>
            <div className={styles.heroStat}>
              <span className={styles.heroStatNum}>100%</span>
              <span className={styles.heroStatLabel}>Satisfaction</span>
            </div>
          </div>
        </div>
      </div>

      {/* === MAIN CONTENT === */}
      <div className={`container ${styles.content} animate-fade-in`}>

        {/* === REVIEW CARDS === */}
        <div className={styles.reviewsSection}>
          <h2 className={styles.sectionTitle}>Client Experiences</h2>

          {loading ? (
            <div className={styles.loading}>
              <div className={styles.spinner}></div>
              <p>Loading reviews...</p>
            </div>
          ) : (
            <div className={styles.reviewsGrid}>
              {reviews.map((review: any, i: number) => (
                <div
                  key={review.id}
                  className={`glass ${styles.reviewCard}`}
                  style={{ animationDelay: `${i * 80}ms` }}
                >
                  {/* Card Top */}
                  <div className={styles.cardTop}>
                    <div className={styles.quoteIcon}>"</div>
                    <div className={styles.starRow}>
                      {[1, 2, 3, 4, 5].map((s) => (
                        <span key={s} className={s <= review.rating ? styles.starFilled : styles.starEmpty}>
                          ★
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Review Text */}
                  <p className={styles.reviewText}>{review.content}</p>

                  {/* Author */}
                  <div className={styles.author}>
                    <div className={styles.avatar}>
                      {review.authorName?.charAt(0)?.toUpperCase() || "A"}
                    </div>
                    <div className={styles.authorInfo}>
                      <h4>{review.authorName}</h4>
                      <p>{new Date(review.createdAt).toLocaleDateString("en-US", { year: "numeric", month: "long" })}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* === FORM SIDEBAR === */}
        <div className={styles.formSection}>
          <ReviewForm onReviewAdded={handleReviewAdded} />
        </div>
      </div>

      {/* === BOTTOM BANNER === */}
      <div className={styles.bottomBanner}>
        <Image
          src="https://images.unsplash.com/photo-1598928506311-c55d43f11155?auto=format&fit=crop&q=80&w=2000"
          alt="Design studio"
          fill
          style={{ objectFit: "cover" }}
        />
        <div className={styles.bottomBannerOverlay}></div>
        <div className={styles.bottomBannerContent}>
          <h3>Ready to transform your space?</h3>
          <p>Join hundreds of satisfied clients who trust Workshop with their interiors.</p>
          <a href="/contact" className="btn btn-primary">Book a Consultation</a>
        </div>
      </div>
    </div>
  );
}
