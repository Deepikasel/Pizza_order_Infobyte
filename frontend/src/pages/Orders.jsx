import React, { useEffect, useState, useRef } from "react";
import API from "../api/axios";
import "./Orders.css";

export default function Orders() {
  const [orders, setOrders] = useState([]);
  const canvasRef = useRef(null);

  useEffect(() => {
    API.get("/orders/my-orders")
      .then(res => setOrders(res.data))
      .catch(() => {});
  }, []);

  // FAST BACKGROUND ANIMATION
  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    let w = canvas.width = window.innerWidth;
    let h = canvas.height = window.innerHeight;

    const icons = ["🍕", "📦", "🚚", "🧀"];
    const particles = [];

    for (let i = 0; i < 80; i++) {
      particles.push({
        x: Math.random() * w,
        y: Math.random() * h,
        size: 18 + Math.random() * 20,
        dx: (Math.random() - 0.5) * 8, // FAST
        dy: (Math.random() - 0.5) * 8, // FAST
        icon: icons[Math.floor(Math.random() * icons.length)],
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
    <div className="orders-page">
      <canvas ref={canvasRef} className="orders-canvas" />

      <div className="orders-container">
        <h2>📦 My Orders</h2>

        {orders.length === 0 && (
          <p className="empty-text">No orders yet 🍕</p>
        )}

        {orders.map(order => (
          <div key={order._id} className="order-card">
            <p><b>Pizza:</b> {order.pizza.base} + {order.pizza.sauce}</p>
            <p><b>Status:</b> <span className={`status ${order.status.toLowerCase()}`}>{order.status}</span></p>
            <p><b>Price:</b> ₹{order.price}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
