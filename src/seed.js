// Seed Data - Populate database with sample products
// Run this script to populate initial product data
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Product = require('./models/Product');

dotenv.config();

const products = [
  {
    name: 'iPhone 15 Pro',
    price: 999,
    description: 'The latest iPhone with A17 Pro chip, titanium design, and advanced camera system.',
    stock: 50,
    category: 'Electronics',
    image: 'https://example.com/iphone15pro.jpg'
  },
  {
    name: 'Samsung Galaxy S24 Ultra',
    price: 1199,
    description: 'Premium Android smartphone with S Pen, AI features, and 200MP camera.',
    stock: 45,
    category: 'Electronics',
    image: 'https://example.com/galaxys24ultra.jpg'
  },
  {
    name: 'MacBook Pro 16"',
    price: 2499,
    description: 'Powerful laptop with M3 Max chip, perfect for professionals and creatives.',
    stock: 30,
    category: 'Computers',
    image: 'https://example.com/macbookpro.jpg'
  },
  {
    name: 'Sony WH-1000XM5',
    price: 399,
    description: 'Premium noise-canceling headphones with exceptional sound quality.',
    stock: 100,
    category: 'Audio',
    image: 'https://example.com/sonyxm5.jpg'
  },
  {
    name: 'Nike Air Max 270',
    price: 150,
    description: 'Classic running shoes with Air Max cushioning for all-day comfort.',
    stock: 200,
    category: 'Footwear',
    image: 'https://example.com/airmax270.jpg'
  },
  {
    name: 'Adidas Ultraboost 22',
    price: 190,
    description: 'High-performance running shoes with Boost technology.',
    stock: 150,
    category: 'Footwear',
    image: 'https://example.com/ultraboost.jpg'
  },
  {
    name: 'Levi\'s 501 Original Fit Jeans',
    price: 79,
    description: 'Classic straight-leg jeans, a timeless wardrobe essential.',
    stock: 300,
    category: 'Clothing',
    image: 'https://example.com/levis501.jpg'
  },
  {
    name: 'Apple Watch Series 9',
    price: 399,
    description: 'Advanced smartwatch with health tracking, GPS, and cellular options.',
    stock: 80,
    category: 'Wearables',
    image: 'https://example.com/watch9.jpg'
  },
  {
    name: 'PlayStation 5',
    price: 499,
    description: 'Next-gen gaming console with 4K graphics and ray tracing.',
    stock: 25,
    category: 'Gaming',
    image: 'https://example.com/ps5.jpg'
  },
  {
    name: 'Canon EOS R6 Mark II',
    price: 2499,
    description: 'Professional mirrorless camera with 24.2MP sensor and 4K video.',
    stock: 20,
    category: 'Cameras',
    image: 'https://example.com/eosr6.jpg'
  },
  {
    name: 'Dyson V15 Detect',
    price: 749,
    description: 'Cordless vacuum with laser dust detection and intelligent cleaning.',
    stock: 40,
    category: 'Home',
    image: 'https://example.com/dysonv15.jpg'
  },
  {
    name: 'Instant Pot Duo 7-in-1',
    price: 89,
    description: 'Multi-functional electric pressure cooker for easy meal preparation.',
    stock: 120,
    category: 'Kitchen',
    image: 'https://example.com/instantpot.jpg'
  }
];

const seedDatabase = async () => {
  // Connect to MongoDB and seed products
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/shoppyglobe');
    console.log('Connected to MongoDB');

    // Clear existing products
    await Product.deleteMany({});
    console.log('Cleared existing products');

    // Insert new products
    await Product.insertMany(products);
    console.log('Seeded products successfully');

    console.log('Database seeding completed!');
    process.exit(0);
  } catch (error) {
    console.error(`Error: ${error.message}`);
    process.exit(1);
  }
};

seedDatabase();
