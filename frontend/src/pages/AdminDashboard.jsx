import React, { useEffect, useState, useRef } from "react";
import API from "../api/axios";
import "./AdminDashboard.css";

export default function AdminDashboard() {
  const [orders, setOrders] = useState([]);
  const [inventory, setInventory] = useState([]);
  const canvasRef = useRef(null);

  useEffect(() => {
    API.get("/admin/orders").then(res => setOrders(res.data));
    API.get("/admin/inventory").then(res => setInventory(res.data));
  }, []);

  const updateStatus = (id, status) => {
    API.put(`/admin/order/${id}`, { status })
      .then(() => window.location.reload());
  };

  /* FAST ADMIN BACKGROUND ANIMATION */
  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    let w = canvas.width = window.innerWidth;
    let h = canvas.height = window.innerHeight;

    const icons = ["📦", "🚚", "⚙️", "📊"];
    const particles = [];

    for (let i = 0; i < 90; i++) {
      particles.push({
        x: Math.random() * w,
        y: Math.random() * h,
        size: 16 + Math.random() * 20,
        dx: (Math.random() - 0.5) * 9, // VERY FAST
        dy: (Math.random() - 0.5) * 9,
        icon: icons[Math.floor(Math.random() * icons.length)]
      });
    }

    function animate() {
      ctx.clearRect(0, 0, w, h);
      particles.forEach(p => {
        ctx.font = `${p.size}px serif`;
        ctx.fillText(p.icon, p.x, p.y);
        p.x += p.dx;
        p.y += p.dy;

        if (p.x > w) p.x = 0;
        if (p.x < 0) p.x = w;
        if (p.y > h) p.y = 0;
        if (p.y < 0) p.y = h;
      });
      requestAnimationFrame(animate);
    }

    animate();

    window.addEventListener("resize", () => {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    });
  }, []);

  return (
    <div className="admin-page">
      <canvas ref={canvasRef} className="admin-canvas" />

      <div className="admin-container">
        <h2>🛠 Admin Dashboard</h2>

        {/* ORDERS */}
        <section>
          <h3>📦 Orders</h3>
          {orders.map(order => (
            <div key={order._id} className="admin-card">
              <p><b>User:</b> {order.user.email}</p>
              <p><b>Status:</b> {order.status}</p>

              <select
                onChange={e => updateStatus(order._id, e.target.value)}
                defaultValue={order.status}
              >
                <option>Order Received</option>
                <option>In Kitchen</option>
                <option>Sent to Delivery</option>
              </select>
            </div>
          ))}
        </section>

        {/* INVENTORY */}
        <section>
          <h3>📊 Inventory</h3>
          {inventory.map(item => (
            <div key={item._id} className="inventory-card">
              <p><b>{item.name}</b></p>
              <p>Stock: {item.quantity}</p>
            </div>
          ))}
        </section>
      </div>
    </div>
  );
}
