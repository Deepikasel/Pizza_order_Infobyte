import PizzaCard from "../components/PizzaCard";
import React from "react";
export default function Dashboard() {
  const pizzas = [
    { name: "Margherita", price: 199 },
    { name: "Farmhouse", price: 249 },
    { name: "Peppy Paneer", price: 269 },
    { name: "Veggie Delight", price: 229 }
  ];

  return (
    <div className="page">
      <h2>🍕 Available Pizzas</h2>

      <div className="grid">
        {pizzas.map((pizza, index) => (
          <PizzaCard key={index} pizza={pizza} />
        ))}
      </div>
    </div>
  );
}
