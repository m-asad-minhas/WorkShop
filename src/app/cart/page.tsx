"use client";

import { useCart } from "@/context/CartContext";
import Link from "next/link";
import Image from "next/image";
import styles from "./page.module.css";

export default function CartPage() {
  const { cart, removeFromCart, cartTotal } = useCart();

  return (
    <div className={`container ${styles.page} animate-fade-in`}>
      <div className={styles.header}>
        <h1>Your Cart</h1>
      </div>

      {cart.length === 0 ? (
        <div className={styles.empty}>
          <p>Your cart is currently empty.</p>
          <Link href="/services" className="btn btn-primary" style={{ marginTop: "2rem" }}>
            Browse Collections
          </Link>
        </div>
      ) : (
        <div className={styles.content}>
          <div className={styles.cartItems}>
            {cart.map((item) => (
              <div key={item.id} className={`glass ${styles.cartItem}`}>
                <div className={styles.itemImg}>
                  <Image src={item.image} alt={item.title} fill style={{ objectFit: "cover" }} />
                </div>
                <div className={styles.itemDetails}>
                  <h3>{item.title}</h3>
                  <p>Quantity: {item.quantity}</p>
                  <button className={styles.removeBtn} onClick={() => removeFromCart(item.id)}>Remove</button>
                </div>
                <div className={styles.itemPrice}>
                  ${(item.price * item.quantity).toLocaleString()}
                </div>
              </div>
            ))}
          </div>

          <div className={`glass ${styles.summary}`}>
            <h3>Order Summary</h3>
            <div className={styles.summaryRow}>
              <span>Subtotal</span>
              <span>${cartTotal.toLocaleString()}</span>
            </div>
            <div className={styles.summaryRow}>
              <span>Shipping</span>
              <span>Calculated at checkout</span>
            </div>
            <div className={`${styles.summaryRow} ${styles.total}`}>
              <span>Total</span>
              <span>${cartTotal.toLocaleString()}</span>
            </div>
            <Link href="/login" className={`btn btn-primary ${styles.checkoutBtn}`}>
              Checkout
            </Link>
            <p className={styles.note}>Please login to proceed to checkout and track your shipments.</p>
          </div>
        </div>
      )}
    </div>
  );
}
