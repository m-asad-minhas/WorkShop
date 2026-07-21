import prisma from "@/lib/prisma";
import { addProduct, deleteProduct } from "../actions";

export default async function AdminProducts() {
  const products = await prisma.product.findMany({
    orderBy: { createdAt: "desc" }
  });

  return (
    <div>
      <h1 style={{ color: "var(--foreground)", marginBottom: "2rem" }}>Manage Products</h1>

      <div className="glass" style={{ padding: "2rem", borderRadius: "12px", marginBottom: "3rem" }}>
        <h2 style={{ fontSize: "1.5rem", marginBottom: "1.5rem" }}>Add New Product</h2>
        <form action={addProduct} style={{ display: "flex", flexDirection: "column", gap: "1rem", maxWidth: "500px" }}>
          <div>
            <label style={{ display: "block", marginBottom: "0.5rem" }}>Product Name</label>
            <input type="text" name="name" required style={{ width: "100%", padding: "0.75rem", borderRadius: "4px", border: "1px solid var(--card-border)" }} />
          </div>
          <div>
            <label style={{ display: "block", marginBottom: "0.5rem" }}>Description</label>
            <textarea name="description" required rows={3} style={{ width: "100%", padding: "0.75rem", borderRadius: "4px", border: "1px solid var(--card-border)" }}></textarea>
          </div>
          <div>
            <label style={{ display: "block", marginBottom: "0.5rem" }}>Price ($)</label>
            <input type="number" name="price" step="0.01" required style={{ width: "100%", padding: "0.75rem", borderRadius: "4px", border: "1px solid var(--card-border)" }} />
          </div>
          <div>
            <label style={{ display: "block", marginBottom: "0.5rem" }}>Image URL (Optional)</label>
            <input type="text" name="imageUrl" placeholder="/images/default.jpg" style={{ width: "100%", padding: "0.75rem", borderRadius: "4px", border: "1px solid var(--card-border)" }} />
          </div>
          <button type="submit" className="btn btn-primary" style={{ marginTop: "1rem" }}>Add Product</button>
        </form>
      </div>

      <h2 style={{ fontSize: "1.5rem", marginBottom: "1.5rem" }}>Existing Products</h2>
      <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
        {products.length === 0 ? (
          <p>No products found.</p>
        ) : (
          products.map(product => (
            <div key={product.id} className="glass" style={{ padding: "1.5rem", borderRadius: "8px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div style={{ display: "flex", gap: "1.5rem", alignItems: "center" }}>
                {product.imageUrl && (
                  <img src={product.imageUrl} alt={product.name} style={{ width: "60px", height: "60px", objectFit: "cover", borderRadius: "4px" }} />
                )}
                <div>
                  <h3 style={{ margin: 0, fontSize: "1.2rem", color: "var(--foreground)" }}>{product.name}</h3>
                  <p style={{ margin: 0, color: "var(--primary)" }}>${product.price.toFixed(2)}</p>
                </div>
              </div>
              
              <form action={async () => {
                "use server";
                await deleteProduct(product.id);
              }}>
                <button type="submit" className="btn btn-outline" style={{ padding: "0.5rem 1rem" }}>Delete</button>
              </form>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
