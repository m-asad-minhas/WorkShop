import Image from "next/image";
import Link from "next/link";
import styles from "./page.module.css";

export default function Home() {
  return (
    <div className={styles.page}>
      {/* HERO - Full bleed */}
      <section className={styles.hero}>
        <div className={styles.heroBg}>
          <Image
            src="https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&q=80&w=2000"
            alt="Luxury Interior Design Studio Background"
            fill
            style={{ objectFit: "cover", objectPosition: "center" }}
            priority
          />
          <div className={styles.overlay}></div>
        </div>
        <div className={`container ${styles.heroContent} animate-fade-in delay-100`}>
          <div className={`glass ${styles.heroCard}`}>
            <h1>Curated Spaces for Modern Living.</h1>
            <p className={styles.heroText}>
              Elevate your home with our bespoke interior architecture and exclusive furniture collections.
            </p>
            <div className={styles.ctaGroup}>
              <Link href="/services" className="btn btn-primary">Shop Collections</Link>
              <Link href="/contact" className="btn btn-outline">Book Consultation</Link>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className={`container ${styles.features} animate-fade-in delay-200`}>
        <div className={styles.featureGrid}>
          <div className={styles.featureItem}>
            <span className={styles.featureNumber}>01</span>
            <h3>Bespoke Design</h3>
            <p>Tailored interior solutions that reflect your personal aesthetic.</p>
          </div>
          <div className={styles.featureItem}>
            <span className={styles.featureNumber}>02</span>
            <h3>Luxury Sourcing</h3>
            <p>Access to exclusive furniture and decor from global artisans.</p>
          </div>
          <div className={styles.featureItem}>
            <span className={styles.featureNumber}>03</span>
            <h3>White Glove Delivery</h3>
            <p>Seamless installation and premium delivery on all orders.</p>
          </div>
        </div>
      </section>

      {/* GALLERY */}
      <section className={styles.gallery}>
        <div className={styles.galleryGrid}>
          <div className={`${styles.galleryItem} ${styles.galleryLarge}`}>
            <Image
              src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&q=80&w=1200"
              alt="Contemporary living room design"
              fill
              style={{ objectFit: "cover" }}
            />
            <div className={styles.galleryOverlay}>
              <span>Living Spaces</span>
            </div>
          </div>
          <div className={styles.galleryRight}>
            <div className={styles.galleryItem}>
              <Image
                src="https://images.unsplash.com/photo-1618221195710-dd6b14640fce?auto=format&fit=crop&q=80&w=800"
                alt="Minimal bedroom design"
                fill
                style={{ objectFit: "cover" }}
              />
              <div className={styles.galleryOverlay}><span>Bedrooms</span></div>
            </div>
            <div className={styles.galleryItem}>
              <Image
                src="https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?auto=format&fit=crop&q=80&w=800"
                alt="Modern kitchen design"
                fill
                style={{ objectFit: "cover" }}
              />
              <div className={styles.galleryOverlay}><span>Kitchens</span></div>
            </div>
          </div>
        </div>
      </section>

      {/* STUDIO SECTION */}
      <section className={styles.studio}>
        <div className={styles.studioBg}>
          <Image
            src="https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&q=80&w=2000"
            alt="Atelier Design Studio"
            fill
            style={{ objectFit: "cover", objectPosition: "center" }}
          />
          <div className={styles.studioOverlay}></div>
        </div>
        <div className={`container ${styles.studioContent}`}>
          <p className={styles.studioLabel}>Our Atelier</p>
          <h2>Crafted with intention, refined with passion.</h2>
          <p className={styles.studioText}>
            Our studio in Design City has been transforming living spaces for over a decade.
            Every project is a collaboration — a dialogue between your vision and our expertise.
          </p>
          <Link href="/contact" className="btn btn-primary">Visit Our Studio</Link>
        </div>
      </section>
    </div>
  );
}
