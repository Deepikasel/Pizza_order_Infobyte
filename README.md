# Pizza Order Management System

A full-stack pizza ordering application built with **React**, **Node.js**, and **MongoDB**. This app provides a complete solution for both **users** and **admin** to manage pizza orders, inventory, and order status updates in real-time.

---

## Features

### User Features:
1. **User Registration & Login**
   - Email verification on registration.
   - Forgot password functionality.
   - JWT-based authentication and authorization.

2. **Pizza Dashboard**
   - View all available pizza varieties.
   - Create custom pizza orders:
     - Choose from **5 pizza bases**.
     - Choose from **5 sauces**.
     - Select a **cheese type**.
     - Select **veggies** and **meats**.
     
3. **Payment Integration**
   - Razorpay test mode integration for checkout.
   - On successful payment in test mode, the order is placed and confirmed.

4. **Order Status Tracking**
   - Real-time updates for every stage:
     - Order Received
     - In the Kitchen
     - Sent to Delivery

---

### Admin Features:
1. **Admin Login**
   - Separate login system for admin users.

2. **Inventory Management**
   - Track pizza bases, sauces, cheeses, veggies, and meats.
   - Automatically update stock after each order.

3. **Stock Notifications**
   - Scheduled email notifications when any item falls below a threshold (e.g., pizza base < 20).

4. **Order Management**
   - View incoming orders.
   - Update order status (Order Received → In the Kitchen → Sent to Delivery).
   - Real-time reflection of status changes on user dashboards.

---

## Tech Stack

| Layer          | Technology                        |
|----------------|----------------------------------|
| Frontend       | React, React Router, Axios        |
| Backend        | Node.js, Express.js               |
| Database       | MongoDB, Mongoose                |
| Authentication | JWT, Email verification           |
| Payment        | Razorpay (Test Mode)              |
| Notifications  | NodeMailer (for stock alerts)    |

---

## Project Structure

pizza-order-app/
├─ backend/
│ ├─ controllers/ # API controllers for auth, admin, orders, pizza
│ ├─ models/ # MongoDB schemas
│ ├─ routes/ # Express routes
│ ├─ config/ # DB and mail configuration
│ ├─ middleware/ # Authentication & authorization
│ ├─ utils/ # Helper functions (e.g., sendEmail)
│ └─ server.js # Entry point for backend
├─ frontend/
│ ├─ src/
│ │ ├─ components/ # Reusable React components (Navbar, PizzaCard)
│ │ ├─ pages/ # Dashboard, Login, Home, ForgotPassword
│ │ ├─ context/ # React Context for auth
│ │ └─ api/ # Axios API requests
│ ├─ package.json
│ └─ index.html
├─ .gitignore
├─ README.md
└─ package.json


---

## Installation

1. Clone the repository:

```bash
git clone <your-repo-url>
cd pizza-order-app
2. Install backend dependencies:

cd backend
npm install

3. Install frontend dependencies:

cd ../frontend
npm install

4. Create a .env file in the backend folder:

MONGO_URI=<Your MongoDB connection string>
JWT_SECRET=<Your JWT secret>
EMAIL_USER=<Admin email for notifications>
EMAIL_PASS=<Email password or app-specific password>
RAZORPAY_KEY_ID=<Razorpay Key ID>
RAZORPAY_KEY_SECRET=<Razorpay Key Secret>

Running the App
Backend:
cd backend
npm run dev

Frontend:
cd frontend
npm start
