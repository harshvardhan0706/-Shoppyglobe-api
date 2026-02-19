// ShoppyGlobe API - Main Server File
// This is the entry point for the Node.js Express application
// Configure middleware, routes, and error handling

const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');

// Import routes
const productRoutes = require('./routes/productRoutes');
const cartRoutes = require('./routes/cartRoutes');
const authRoutes = require('./routes/authRoutes');

// Import middleware
const errorHandler = require('./middleware/errorHandler');

const app = express();
const PORT = process.env.PORT || 5000;

// Connect to MongoDB database
connectDB();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/products', productRoutes);
app.use('/api/cart', cartRoutes);
app.use('/api/auth', authRoutes);

// Error handling middleware
app.use(errorHandler);

// Root route - API health check
app.get('/', (req, res) => {
  res.json({
    message: 'Welcome to ShoppyGlobe API',
    version: '1.0.0',
    endpoints: {
      auth: '/api/auth',
      products: '/api/products',
      cart: '/api/cart'
    }
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`ShoppyGlobe API running on port ${PORT}`);
});

module.exports = app;
