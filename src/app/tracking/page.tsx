"use client";

import styles from "./page.module.css";
import Link from "next/link";
import Image from "next/image";

export default function TrackingPage() {
  // Mock tracking data
  const orderId = "#ORD-2026-9081";
  const status = "dispatched"; // processing, dispatched, in-transit, delivered

  const stages = [
    { id: "processing", label: "Processing", date: "July 14, 2026" },
    { id: "dispatched", label: "Dispatched", date: "July 16, 2026" },
    { id: "in-transit", label: "In Transit", date: "Pending" },
    { id: "delivered", label: "Delivered", date: "Pending" }
  ];

  const currentStageIndex = stages.findIndex(s => s.id === status);

  return (
    <div className={`container ${styles.page} animate-fade-in`}>
      <div className={styles.header}>
        <h1>Shipment Tracking</h1>
        <p>Order {orderId}</p>
      </div>

      <div className={`glass ${styles.trackingCard}`}>
        <div className={styles.timeline}>
          {stages.map((stage, index) => {
            const isCompleted = index <= currentStageIndex;
            const isCurrent = index === currentStageIndex;
            
            return (
              <div key={stage.id} className={`${styles.stage} ${isCompleted ? styles.completed : ''} ${isCurrent ? styles.current : ''}`}>
                <div className={styles.circle}></div>
                <div className={styles.stageInfo}>
                  <h4>{stage.label}</h4>
                  <p>{stage.date}</p>
                </div>
                {index < stages.length - 1 && <div className={styles.line}></div>}
              </div>
            );
          })}
        </div>

        <div className={styles.orderSummary}>
          <h3>Order Details</h3>
          <div className={styles.productInfo}>
            <div className={styles.productImg}>
              <Image src="https://images.unsplash.com/photo-1538688525198-9b88f6f53126?auto=format&fit=crop&q=80&w=200" alt="Custom Furniture" fill style={{ objectFit: "cover" }} />
            </div>
            <div className={styles.productText}>
              <h4>Custom Furniture Design</h4>
              <p>Quantity: 1</p>
              <p className={styles.price}>$3,000</p>
            </div>
          </div>
          <div className={styles.addressBox}>
            <h4>Shipping Address</h4>
            <p>123 Client Lane</p>
            <p>Suite 400</p>
            <p>Design City, DC 90210</p>
          </div>
        </div>

        <div className={styles.actions}>
          <Link href="/" className="btn btn-primary">Return to Studio</Link>
          <Link href="/contact" className="btn btn-outline" style={{ marginLeft: "1rem" }}>Contact Support</Link>
        </div>
      </div>
    </div>
  );
}
