import React, { useState, useEffect, useRef } from "react";
import "./PizzaBuilder.css";

export default function PizzaBuilder() {
  const [pizza, setPizza] = useState({});
  const canvasRef = useRef(null);

  // Animate background
  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    let width = canvas.width = window.innerWidth;
    let height = canvas.height = window.innerHeight;

    // Pizza elements
    const elements = [];
    const emojis = ["🍕", "🍅", "🧀", "🌿"];
    for (let i = 0; i < 60; i++) {
      elements.push({
        x: Math.random() * width,
        y: Math.random() * height,
        size: 20 + Math.random() * 30,
        speedX: (Math.random() - 0.5) * 5, // horizontal speed
        speedY: (Math.random() - 0.5) * 5, // vertical speed
        emoji: emojis[Math.floor(Math.random() * emojis.length)],
      });
    }

    function animate() {
      ctx.clearRect(0, 0, width, height);
      elements.forEach(el => {
        ctx.font = `${el.size}px serif`;
        ctx.fillText(el.emoji, el.x, el.y);

        el.x += el.speedX;
        el.y += el.speedY;

        // Wrap around screen
        if (el.x > width) el.x = 0;
        if (el.x < 0) el.x = width;
        if (el.y > height) el.y = 0;
        if (el.y < 0) el.y = height;
      });
      requestAnimationFrame(animate);
    }

    animate();

    // Resize canvas dynamically
    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", handleResize);

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <div className="pizza-page">
      {/* Canvas for animated background */}
      <canvas ref={canvasRef} className="pizza-canvas"></canvas>

      {/* Center Card */}
      <div className="pizza-card">
        <h2>🍕 Build Your Pizza</h2>
        <p>Customize your pizza with fresh ingredients!</p>

        <div className="select-group">
          <label htmlFor="base">Choose Base:</label>
          <select
            id="base"
            value={pizza.base || ""}
            onChange={(e) => setPizza({ ...pizza, base: e.target.value })}
          >
            <option value="">Select Base</option>
            <option value="Thin Crust">Thin Crust</option>
            <option value="Cheese Burst">Cheese Burst</option>
            <option value="Whole Wheat">Whole Wheat</option>
            <option value="Pan Base">Pan Base</option>
            <option value="Classic">Classic</option>
          </select>
        </div>

        <div className="select-group">
          <label htmlFor="sauce">Choose Sauce:</label>
          <select
            id="sauce"
            value={pizza.sauce || ""}
            onChange={(e) => setPizza({ ...pizza, sauce: e.target.value })}
          >
            <option value="">Select Sauce</option>
            <option value="Tomato">Tomato</option>
            <option value="Pesto">Pesto</option>
            <option value="BBQ">BBQ</option>
            <option value="Alfredo">Alfredo</option>
            <option value="Spicy">Spicy</option>
          </select>
        </div>

        <button className="proceed-btn">Proceed to Pay</button>
      </div>
    </div>
  );
}
