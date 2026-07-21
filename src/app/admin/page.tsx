import prisma from "@/lib/prisma";

export default async function AdminDashboard() {
  // Fetch some dummy or real metrics
  const totalUsers = await prisma.user.count();
  const totalOrders = await prisma.order.count();
  const allOrders = await prisma.order.findMany({
    select: { totalAmount: true }
  });
  
  const totalSales = allOrders.reduce((sum, order) => sum + order.totalAmount, 0);

  return (
    <div>
      <h1 style={{ color: "var(--foreground)", marginBottom: "2rem" }}>Dashboard Overview</h1>
      
      <div style={{ display: "flex", gap: "2rem", marginBottom: "3rem" }}>
        {/* Metric Card 1 */}
        <div className="glass" style={{ flex: 1, padding: "2rem", borderRadius: "12px", textAlign: "center" }}>
          <h3 style={{ fontSize: "1.2rem", marginBottom: "0.5rem" }}>Total Sales</h3>
          <p style={{ fontSize: "2.5rem", fontWeight: "bold", color: "var(--primary)" }}>
            ${totalSales.toFixed(2)}
          </p>
        </div>

        {/* Metric Card 2 */}
        <div className="glass" style={{ flex: 1, padding: "2rem", borderRadius: "12px", textAlign: "center" }}>
          <h3 style={{ fontSize: "1.2rem", marginBottom: "0.5rem" }}>Total Orders</h3>
          <p style={{ fontSize: "2.5rem", fontWeight: "bold", color: "var(--primary)" }}>
            {totalOrders}
          </p>
        </div>

        {/* Metric Card 3 */}
        <div className="glass" style={{ flex: 1, padding: "2rem", borderRadius: "12px", textAlign: "center" }}>
          <h3 style={{ fontSize: "1.2rem", marginBottom: "0.5rem" }}>Total Users</h3>
          <p style={{ fontSize: "2.5rem", fontWeight: "bold", color: "var(--primary)" }}>
            {totalUsers}
          </p>
        </div>
      </div>

      <h2 style={{ color: "var(--foreground)", marginBottom: "1rem" }}>Recent Activity</h2>
      <div className="glass" style={{ padding: "2rem", borderRadius: "12px" }}>
        <p style={{ color: "var(--primary)" }}>Recent orders and activity will appear here.</p>
      </div>
    </div>
  );
}
