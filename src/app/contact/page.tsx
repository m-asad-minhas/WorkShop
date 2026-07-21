import Image from "next/image";
import styles from "./page.module.css";

export default function ContactPage() {
  return (
    <div className={styles.page}>
      {/* Page Hero Banner */}
      <div className={styles.heroBanner}>
        <Image
          src="https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&q=80&w=2000"
          alt="Interior design studio workspace"
          fill
          style={{ objectFit: "cover", objectPosition: "center" }}
          priority
        />
        <div className={styles.heroBannerOverlay}></div>
        <div className={styles.heroBannerContent}>
          <h1>Get In Touch</h1>
          <p>We'd love to hear from you. Drop us a message or visit our workshop.</p>
        </div>
      </div>

      <div className={`container ${styles.content} animate-fade-in`}>
        <div className={`glass ${styles.info}`}>
          <h3>Contact Information</h3>
          <div className={styles.infoItem}>
            <span className={styles.infoIcon}>📍</span>
            <p><strong>Address:</strong> 123 Creative Avenue, Design City, DC 90210</p>
          </div>
          <div className={styles.infoItem}>
            <span className={styles.infoIcon}>📞</span>
            <p><strong>Phone:</strong> (555) 123-4567</p>
          </div>
          <div className={styles.infoItem}>
            <span className={styles.infoIcon}>✉️</span>
            <p><strong>Email:</strong> hello@workshop.studio</p>
          </div>
          <div className={styles.infoItem}>
            <span className={styles.infoIcon}>🕐</span>
            <p><strong>Hours:</strong> Mon – Fri, 9am – 6pm</p>
          </div>

          <div className={styles.studioImg}>
            <Image
              src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=800"
              alt="Our studio interior"
              fill
              style={{ objectFit: "cover" }}
            />
          </div>
        </div>

        <form className={`glass ${styles.form}`}>
          <h3>Send a Message</h3>
          <div className={styles.inputGroup}>
            <label htmlFor="name">Name</label>
            <input type="text" id="name" placeholder="Your Name" required />
          </div>
          <div className={styles.inputGroup}>
            <label htmlFor="email">Email</label>
            <input type="email" id="email" placeholder="your@email.com" required />
          </div>
          <div className={styles.inputGroup}>
            <label htmlFor="message">Message</label>
            <textarea id="message" rows={5} placeholder="How can we help you?" required></textarea>
          </div>
          <button type="submit" className="btn btn-primary" style={{ width: "100%" }}>Send Message</button>
        </form>
      </div>
    </div>
  );
}
