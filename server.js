// server.js
const express = require('express');
const path = require('path');

const app = express();
const PORT = 3000;

// This line tells Express to serve any static files (HTML, CSS, images)
// from the 'public' directory.
app.use(express.static(path.join(__dirname, 'public')));

// A simple API endpoint (example for later)
app.get('/api/products', (req, res) => {
  // In a real app, you'd get this from a database
  res.json([
    { id: 1, name: 'Organic Bananas', price: 1.29, image: 'banana.jpg' },
    { id: 2, name: 'Fresh Milk (1L)', price: 2.49, image: 'milk.jpg' },
    { id: 3, name: 'Sourdough Bread', price: 4.99, image: 'bread.jpg' },
  ]);
});

// Start the server
app.listen(PORT, () => {
  console.log(`🚀 Quick Commerce server running at http://localhost:${PORT}`);
});