"use client";

import styles from "./page.module.css";
import Image from "next/image";
import { useCart } from "@/context/CartContext";
import { useState } from "react";

const services = [
  {
    id: "pkg-1",
    title: "Virtual Consultation",
    price: 250,
    desc: "A 1-hour personalized video consultation to discuss your vision, layout ideas, and color palettes.",
    img: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "pkg-2",
    title: "Room Makeover Package",
    price: 1500,
    desc: "Complete design concept for one room, including 3D renders, a shopping list, and layout plan.",
    img: "https://images.unsplash.com/photo-1618221195710-dd6b14640fce?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "pkg-3",
    title: "Full Home Sourcing",
    price: 5000,
    desc: "We source and procure luxury furnishings for your entire home, utilizing our exclusive artisan network.",
    img: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "pkg-4",
    title: "Custom Furniture Design",
    price: 3000,
    desc: "Bespoke furniture piece designed exclusively for your space and crafted by master artisans.",
    img: "https://images.unsplash.com/photo-1538688525198-9b88f6f53126?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "pkg-5",
    title: "Lighting Design",
    price: 800,
    desc: "Curated lighting plan to set the perfect mood in every corner of your home.",
    img: "https://images.unsplash.com/photo-1565538810643-b5bdb714032a?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "pkg-6",
    title: "Outdoor & Garden Design",
    price: 2200,
    desc: "Transform your outdoor spaces with landscape design, furniture curation, and plant styling.",
    img: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?auto=format&fit=crop&q=80&w=800"
  },
];

export default function ServicesPage() {
  const { addToCart } = useCart();
  const [addedId, setAddedId] = useState<string | null>(null);

  const handleAddToCart = (pkg: any) => {
    addToCart({ id: pkg.id, title: pkg.title, price: pkg.price, quantity: 1, image: pkg.img });
    setAddedId(pkg.id);
    setTimeout(() => setAddedId(null), 2000);
  };

  return (
    <div className={styles.page}>
      {/* Hero Banner */}
      <div className={styles.heroBanner}>
        <Image
          src="https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&q=80&w=2000"
          alt="Interior design collections"
          fill
          style={{ objectFit: "cover", objectPosition: "center" }}
          priority
        />
        <div className={styles.heroBannerOverlay}></div>
        <div className={styles.heroBannerContent}>
          <h1>Design Packages & Collections</h1>
          <p>Curated services and exclusive packages to transform your living spaces.</p>
        </div>
      </div>

      <div className={`container ${styles.gridWrapper} animate-fade-in`}>
        <div className={styles.grid}>
          {services.map((service, i) => (
            <div
              key={service.id}
              className={`glass ${styles.card}`}
              style={{ animationDelay: `${i * 100}ms` }}
            >
              <div className={styles.imgWrapper}>
                <Image
                  src={service.img}
                  alt={service.title}
                  fill
                  style={{ objectFit: "cover" }}
                />
                <div className={styles.imgOverlay}></div>
              </div>
              <div className={styles.cardContent}>
                <div className={styles.cardHeader}>
                  <h3>{service.title}</h3>
                  <span className={styles.price}>${service.price.toLocaleString()}</span>
                </div>
                <p>{service.desc}</p>
                <button
                  className={`btn ${addedId === service.id ? "btn-outline" : "btn-primary"} ${styles.cartBtn}`}
                  onClick={() => handleAddToCart(service)}
                >
                  {addedId === service.id ? "✓ Added!" : "Add to Cart"}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
