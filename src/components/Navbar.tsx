"use client";

import Link from "next/link";
import { useCart } from "@/context/CartContext";
import styles from "./Navbar.module.css";
import { useState, useEffect } from "react";

export default function Navbar() {
  const { cart } = useCart();
  const itemCount = cart.reduce((total, item) => total + item.quantity, 0);
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className={`${styles.navbar} ${scrolled ? styles.scrolled : ""}`}>
      <div className={styles.navContainer}>

        {/* Logo */}
        <Link href="/" className={styles.logo}>
          <svg className={styles.logoMark} viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect x="4" y="4" width="10" height="10" fill="currentColor" opacity="0.8"/>
            <rect x="18" y="4" width="10" height="10" fill="currentColor" opacity="0.4"/>
            <rect x="4" y="18" width="10" height="10" fill="currentColor" opacity="0.4"/>
            <rect x="18" y="18" width="10" height="10" fill="currentColor" opacity="0.8"/>
          </svg>
          <span className={styles.logoText}>
            Workshop<span className={styles.logoDot}>.</span>
          </span>
        </Link>

        {/* Nav Links */}
        <ul className={`${styles.navLinks} ${menuOpen ? styles.menuOpen : ""}`}>
          <li><Link href="/" onClick={() => setMenuOpen(false)}>Studio</Link></li>
          <li><Link href="/services" onClick={() => setMenuOpen(false)}>Collections</Link></li>
          <li><Link href="/reviews" onClick={() => setMenuOpen(false)}>Testimonials</Link></li>
          <li><Link href="/contact" onClick={() => setMenuOpen(false)}>Inquire</Link></li>
        </ul>

        {/* Actions */}
        <div className={styles.actions}>
          <Link href="/login" className={styles.loginLink}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="8" r="4"/><path d="M4 20c0-4 3.6-7 8-7s8 3 8 7"/></svg>
            Client Portal
          </Link>
          <Link href="/cart" className={styles.cartLink}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 01-8 0"/></svg>
            {itemCount > 0 && <span className={styles.badge}>{itemCount}</span>}
          </Link>

          {/* Hamburger */}
          <button
            className={styles.hamburger}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            <span className={`${styles.bar} ${menuOpen ? styles.bar1Open : ""}`}></span>
            <span className={`${styles.bar} ${menuOpen ? styles.bar2Open : ""}`}></span>
            <span className={`${styles.bar} ${menuOpen ? styles.bar3Open : ""}`}></span>
          </button>
        </div>
      </div>
    </nav>
  );
}
