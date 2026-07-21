import Link from "next/link";
import { ReactNode } from "react";

export default function AdminLayout({ children }: { children: ReactNode }) {
  return (
    <div className="admin-layout" style={{ display: "flex", minHeight: "100vh" }}>
      {/* Sidebar */}
      <aside
        style={{
          width: "250px",
          backgroundColor: "var(--foreground)",
          color: "var(--background)",
          padding: "2rem",
          display: "flex",
          flexDirection: "column",
          gap: "1.5rem",
        }}
      >
        <h2 style={{ color: "var(--accent)", marginBottom: "2rem" }}>Admin Portal</h2>
        <nav style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
          <Link href="/admin" style={{ color: "var(--background)", textDecoration: "none" }}>
            Dashboard
          </Link>
          <Link href="/admin/products" style={{ color: "var(--background)", textDecoration: "none" }}>
            Products
          </Link>
          <Link href="/admin/theme" style={{ color: "var(--background)", textDecoration: "none" }}>
            Theme Settings
          </Link>
          <Link href="/" style={{ color: "var(--accent)", textDecoration: "none", marginTop: "2rem" }}>
            &larr; Back to Store
          </Link>
        </nav>
      </aside>

      {/* Main Content */}
      <div style={{ flex: 1, backgroundColor: "var(--background)", padding: "2rem", overflowY: "auto" }}>
        {children}
      </div>
    </div>
  );
}
