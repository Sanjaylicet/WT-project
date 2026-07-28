# QuickMart: 15-Minute Grocery Delivery Platform

[![Node.js Version](https://img.shields.io/badge/node-%3E%3D%2018.0.0-green.svg)](https://nodejs.org/)
[![Express Version](https://img.shields.io/badge/Express-5.1.0-blue.svg)](https://expressjs.com/)
[![License: ISC](https://img.shields.io/badge/License-ISC-blue.svg)](https://opensource.org/licenses/ISC)

**QuickMart** is a lightweight, responsive Quick Commerce (Q-commerce) web application simulating a 15-minute grocery delivery service. The project is designed with a modern user experience in mind, utilizing clean vanilla CSS styling (including glassmorphism & flat UI principles), dynamic JavaScript interactions, and a lightweight Node.js/Express backend.

---

## 🚀 Key Features

* **Dynamic Product Catalog**: Browse popular grocery items across multiple categories (Fruits & Veg, Dairy, Bakery, Snacks, Beverages).
* **Interactive Shopping Cart**: Add, remove, or modify items directly in your cart. The order summary dynamically recalculates the subtotal, delivery fees, and total price.
* **Persistent Cart State**: Cart items are stored via the browser's `LocalStorage` API, preserving the user's cart even after refreshing the page or restarting the browser.
* **Customer Authentication Layout**: Includes a styled login portal (`login.html`) to simulate customer account access.
* **Node.js Express Backend**: Backed by an Express server (`server.js`) that hosts frontend files and exposes a REST API endpoint (`/api/products`) for fetching product data.
* **Responsive Web Design**: Optimized for both mobile devices and desktops using modern CSS techniques (flexbox, grid, CSS variables) along with FontAwesome icons.

---

## 🛠️ Technology Stack

* **Frontend**: HTML5, CSS3 (Custom Styles), JavaScript (ES6+)
* **Backend**: Node.js, Express.js (v5.x)
* **Libraries & APIs**: FontAwesome Icons (CDN), Web LocalStorage API
* **Icons**: [FontAwesome v6](https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0-beta3/css/all.min.css)

---

## 📁 Repository Structure

```directory
.
├── server.js               # Entry point of the Express.js server
├── package.json            # Node.js project manifest & dependencies
├── package-lock.json       # Version locking file for dependencies
├── public/                 # Client-side web root directory
│   ├── index.html          # Main landing page / product showcase
│   ├── cart.html           # Interactive shopping cart page
│   ├── login.html          # Customer login layout
│   ├── app.js              # Frontend logic (cart management, interactive buttons)
│   ├── style.css           # Modular, responsive stylesheet
│   └── images/             # Product asset images
│       ├── bananas.png
│       ├── milk.png
│       ├── bread.png
│       └── chips.png
└── README.md               # Project documentation (this file)
```

---

## 💻 How to Run Locally

Follow these simple steps to run the application on your computer:

### 1. Prerequisites
Ensure you have [Node.js](https://nodejs.org/) installed (v18.0.0 or higher is recommended).

### 2. Clone the Repository
```bash
git clone https://github.com/Sanjaylicet/WT-project.git
cd WT-project
```

### 3. Install Dependencies
Install the required Express.js package:
```bash
npm install
```

### 4. Start the Application
Run the backend server:
```bash
npm start
```
Upon a successful start, you should see the following output in your terminal:
```bash
🚀 Quick Commerce server running at http://localhost:3000
```

### 5. Access the Web Application
Open your web browser of choice and visit:
`http://localhost:3000`

---

## 📝 REST API Endpoints

The backend Express server exposes the following endpoint:

* **`GET /api/products`**: Returns a JSON list of products.
  * **Response Format:**
    ```json
    [
      { "id": 1, "name": "Organic Bananas", "price": 1.29, "image": "banana.jpg" },
      { "id": 2, "name": "Fresh Milk (1L)", "price": 2.49, "image": "milk.jpg" },
      { "id": 3, "name": "Sourdough Bread", "price": 4.99, "image": "bread.jpg" }
    ]
    ```

---

## 🔮 Future Enhancements
* **Database Integration**: Connect the backend to MongoDB or PostgreSQL for persistent, server-side catalog and user management.
* **OAuth Security**: Implement JSON Web Tokens (JWT) for secure user sessions.
* **Order Tracking**: Integrate a mock map interface for tracking deliveries in real time.
* **Payment Gateway**: Incorporate Stripe or Razorpay API test environments for end-to-end checkout completion.

---

## 📜 License
This project is licensed under the ISC License. See the `package.json` file for more details.