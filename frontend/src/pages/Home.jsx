import React from "react";
import "./Home.css";
import { Link } from "react-router-dom";

const images = [
"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSi9PfjHGZVDHJdPxKw1EMvNjZWJQbWbUNGYQ&s",
  "https://img.freepik.com/free-photo/view-cartoon-chef-with-delicious-3d-pizza_23-2151017557.jpg?semt=ais_hybrid&w=740&q=80",
  "https://www.shutterstock.com/image-vector/pizza-retro-vintage-mascot-character-260nw-2555384017.jpg"
];

export default function Home() {
  return (
    <div className="home-container">
      {/* Hero Section */}
      <div className="hero">
        <div className="hero-text">
          <h1>🍕 Welcome to PizzaCraft</h1>
          <p>
            Build your own delicious pizza, track your orders, and enjoy a
            seamless online pizza experience.
          </p>
        </div>

        <div className="slider">
          <div className="slides">
            {images.map((img, index) => (
              <img src={img} key={index} alt="pizza" />
            ))}
          </div>
        </div>
      </div>

      {/* Dashboard Links */}
      <div className="dashboard-links">
        <Link to="/dashboard" className="card">
          <h3>User Dashboard</h3>
          <p>View pizzas & your profile</p>
        </Link>

        <Link to="/build" className="card">
          <h3>Build Pizza</h3>
          <p>Create your custom pizza</p>
        </Link>

        <Link to="/orders" className="card">
          <h3>My Orders</h3>
          <p>Track order status</p>
        </Link>

        <Link to="/admin" className="card admin">
          <h3>Admin Panel</h3>
          <p>Manage orders & inventory</p>
        </Link>
      </div>
    </div>
  );
}
