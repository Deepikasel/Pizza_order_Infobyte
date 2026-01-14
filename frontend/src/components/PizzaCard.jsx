import { useNavigate } from "react-router-dom";
import React from "react";
export default function PizzaCard({ pizza }) {
  const navigate = useNavigate();

  return (
    <div className="pizza-card">
      <h3>{pizza.name}</h3>
      <p>₹ {pizza.price}</p>
      <button onClick={() => navigate("/build")}>
        Customize
      </button>
    </div>
  );
}
