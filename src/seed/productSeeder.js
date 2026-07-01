import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Product from '../models/productModel.js';
import connectDB from '../config/db.js';

dotenv.config();

const sampleProducts = [
  {
    name: 'Pro Ultrabook Laptop 14"',
    description: 'A premium, high-performance laptop featuring a vibrant 14-inch display, 16GB RAM, 512GB SSD, and an ultra-thin aluminum chassis. Perfect for developers, students, and professionals on the go.',
    category: 'Electronics',
    image: 'https://images.unsplash.com/photo-1496181130204-755241524eab?w=600&auto=format&fit=crop&q=80',
    price: 999.99,
    stock: 15,
  },
  {
    name: 'Wireless Ergonomic Precision Mouse',
    description: 'An advanced ergonomic mouse designed to reduce wrist strain. Features high-precision tracking, customizable shortcut buttons, and a dual-mode wireless connection (Bluetooth & 2.4GHz USB receiver).',
    category: 'Electronics',
    image: 'https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?w=600&auto=format&fit=crop&q=80',
    price: 49.99,
    stock: 40,
  },
  {
    name: 'Smart Fitness GPS Watch',
    description: 'Track your health, steps, heart rate, and routes with built-in GPS. Features a customizable high-res AMOLED display, sleep tracking, custom workout plans, and up to 7 days of active battery life.',
    category: 'Electronics',
    image: 'https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?w=600&auto=format&fit=crop&q=80',
    price: 189.99,
    stock: 25,
  },
  {
    name: 'Active Noise Cancelling Wireless Headphones',
    description: 'Immersive sound quality with industry-leading hybrid Active Noise Cancellation. Over-ear design with plush memory foam earcups, Bluetooth 5.2, built-in microphone, and 30 hours of runtime.',
    category: 'Electronics',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&auto=format&fit=crop&q=80',
    price: 149.99,
    stock: 20,
  },
  {
    name: 'RGB Mechanical Gaming Keyboard',
    description: 'A tactical mechanical keyboard with responsive red linear switches, dynamic per-key RGB backlighting, custom macros, and a premium brushed aluminum top plate for long-lasting durability.',
    category: 'Electronics',
    image: 'https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?w=600&auto=format&fit=crop&q=80',
    price: 79.99,
    stock: 30,
  },
  {
    name: 'Minimalist Canvas Daily Backpack',
    description: 'A durable water-resistant canvas backpack featuring a padded laptop compartment (up to 15.6"), hidden anti-theft pockets, comfortable shoulder straps, and a clean, timeless silhouette.',
    category: 'Fashion',
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&auto=format&fit=crop&q=80',
    price: 59.99,
    stock: 35,
  },
  {
    name: 'UltraLight Breathable Running Shoes',
    description: 'Engineered for comfort and athletic performance. Features a breathable knit upper, responsive shock-absorbing midsole, and a high-traction rubber outsole designed for roads and tracks.',
    category: 'Fashion',
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&auto=format&fit=crop&q=80',
    price: 89.99,
    stock: 18,
  },
  {
    name: 'Classic Vintage Leather Jacket',
    description: 'Crafted from premium full-grain lambskin leather. Features a classic asymmetrical zipper layout, quilted shoulder patches, and soft inner lining. A rugged, stylish staple for any wardrobe.',
    category: 'Fashion',
    image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=600&auto=format&fit=crop&q=80',
    price: 199.99,
    stock: 12,
  },
  {
    name: 'Premium Wool Blend Scarf',
    description: 'A cozy and warm winter scarf woven from a premium wool-cashmere blend. Features subtle fringed edges and a clean neutral design that coordinates effortlessly with winter coats.',
    category: 'Fashion',
    image: 'https://images.unsplash.com/photo-1520635360276-79f3dbd809f6?w=600&auto=format&fit=crop&q=80',
    price: 29.99,
    stock: 50,
  },
  {
    name: 'JavaScript: The Definitive Guide',
    description: 'The seventh edition of the JavaScript bible, detailing the ECMAScript standard. Provides in-depth discussions on core language features, web APIs, testing, and modern frontend tools.',
    category: 'Books',
    image: 'https://images.unsplash.com/photo-1579468118864-1b9ea3c0db4a?w=600&auto=format&fit=crop&q=80',
    price: 44.99,
    stock: 15,
  },
  {
    name: 'Designing Data-Intensive Applications',
    description: 'An essential guide to system design, data architectures, scalability, and distributed systems. Learn how to navigate the complex landscape of databases, processing engines, and messaging queues.',
    category: 'Books',
    image: 'https://images.unsplash.com/photo-1629654297299-c8506221ca97?w=600&auto=format&fit=crop&q=80',
    price: 49.99,
    stock: 22,
  },
  {
    name: 'Ceramic Matte Coffee Mug',
    description: 'A handmade ceramic coffee mug with a sleek matte finish and ergonomic handle. Keeps your coffee, tea, or hot cocoa warm while elevating your desk aesthetic.',
    category: 'Home',
    image: 'https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=600&auto=format&fit=crop&q=80',
    price: 14.99,
    stock: 60,
  },
  {
    name: 'Eco-Friendly Non-Slip Yoga Mat',
    description: 'Made from biodegradable, non-toxic TPE material. Features double-sided non-slip textures, optimal 6mm thickness cushioning for joints, and lightweight carrying strap.',
    category: 'Home',
    image: 'https://images.unsplash.com/photo-1592432678016-e910b452f9a2?w=600&auto=format&fit=crop&q=80',
    price: 34.99,
    stock: 25,
  },
  {
    name: 'Soy Wax Scented Candle',
    description: 'Infuse your home with a relaxing aroma of lavender and sandalwood. Hand-poured soy wax candle in a reusable glass jar, with a cotton wick offering a clean burn for up to 45 hours.',
    category: 'Home',
    image: 'https://images.unsplash.com/photo-1603006905003-be475563bc59?w=600&auto=format&fit=crop&q=80',
    price: 19.99,
    stock: 45,
  },
  {
    name: 'Insulated Stainless Steel Water Bottle',
    description: 'Double-walled vacuum insulated bottle keeping your beverages ice-cold for 24 hours or piping-hot for 12 hours. Features premium powder finish and leaksafe loop cap.',
    category: 'Sports',
    image: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=600&auto=format&fit=crop&q=80',
    price: 24.99,
    stock: 50,
  },
  {
    name: 'Adjustable Dumbbell Set (Pair)',
    description: 'Space-saving adjustable dumbbells allowing weight increments from 5 to 52.5 lbs with a simple turn of a dial. Features durable textured steel handles for secure grip.',
    category: 'Sports',
    image: 'https://images.unsplash.com/photo-1638536532686-d610adfc8e5c?w=600&auto=format&fit=crop&q=80',
    price: 249.99,
    stock: 8,
  },
];

const seedDatabase = async () => {
  try {
    // Connect to database
    await connectDB();

    // Clear existing products
    await Product.deleteMany();
    console.log('Existing products cleared.');

    // Seed products
    const seededProducts = await Product.insertMany(sampleProducts);
    console.log(`Successfully seeded ${seededProducts.length} products!`);

    mongoose.connection.close();
    console.log('Database connection closed.');
    process.exit(0);
  } catch (error) {
    console.error(`Error seeding database: ${error.message}`);
    process.exit(1);
  }
};

seedDatabase();
