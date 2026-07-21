"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import styles from "./page.module.css";
import Image from "next/image";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const router = useRouter();

  const [portalType, setPortalType] = useState<"client" | "admin">("client");

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (portalType === "admin") {
      router.push("/admin");
    } else {
      router.push("/tracking");
    }
  };

  return (
    <div className={styles.page}>
      <div className={styles.splitContainer}>
        <div className={styles.imageSide}>
          <Image 
            src="https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&q=80&w=1000" 
            alt="Atelier Login"
            fill
            style={{ objectFit: "cover" }}
          />
          <div className={styles.overlay}></div>
        </div>
        
        <div className={styles.formSide}>
          <div className={styles.formWrapper}>
            <div style={{ display: "flex", gap: "1rem", marginBottom: "2rem", borderBottom: "1px solid var(--card-border)", paddingBottom: "1rem" }}>
              <button 
                type="button"
                onClick={() => setPortalType("client")}
                style={{ 
                  background: "transparent", 
                  border: "none", 
                  fontSize: "1.2rem",
                  fontWeight: portalType === "client" ? "bold" : "normal",
                  color: portalType === "client" ? "var(--primary)" : "var(--foreground)",
                  cursor: "pointer",
                  paddingBottom: "0.5rem",
                  borderBottom: portalType === "client" ? "2px solid var(--primary)" : "none"
                }}
              >
                Client Portal
              </button>
              <button 
                type="button"
                onClick={() => setPortalType("admin")}
                style={{ 
                  background: "transparent", 
                  border: "none", 
                  fontSize: "1.2rem",
                  fontWeight: portalType === "admin" ? "bold" : "normal",
                  color: portalType === "admin" ? "var(--primary)" : "var(--foreground)",
                  cursor: "pointer",
                  paddingBottom: "0.5rem",
                  borderBottom: portalType === "admin" ? "2px solid var(--primary)" : "none"
                }}
              >
                Admin Portal
              </button>
            </div>

            <h1>{portalType === "client" ? "Client Login" : "Admin Login"}</h1>
            <p>
              {portalType === "client" 
                ? "Sign in to track your shipments and manage your design projects." 
                : "Sign in to manage the store, themes, and products."}
            </p>
            
            <form onSubmit={handleLogin} className={styles.form}>
              <div className={styles.inputGroup}>
                <label htmlFor="email">Email Address</label>
                <input 
                  type="email" 
                  id="email" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={portalType === "client" ? "client@example.com" : "admin@example.com"} 
                  required 
                />
              </div>
              <div className={styles.inputGroup}>
                <label htmlFor="password">Password</label>
                <input 
                  type="password" 
                  id="password" 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••" 
                  required 
                />
              </div>
              <button type="submit" className="btn btn-primary" style={{ width: "100%", marginTop: "1rem" }}>
                Sign In
              </button>
            </form>
            <p className={styles.forgot}>Forgot your password? Contact your designer.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
