const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
require('dotenv').config();

const User = require('./models/User');
const Product = require('./models/Product');
const Order = require('./models/Order');
const Cart = require('./models/Cart');

const products = [
  { name: 'iPhone 15 Pro', description: 'Latest Apple iPhone with A17 Pro chip, titanium design, and advanced camera system.', price: 999, originalPrice: 1099, category: 'Electronics', brand: 'Apple', image: 'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=400', stock: 50, featured: true, discount: 9, rating: 4.8, numReviews: 124 },
  { name: 'Samsung Galaxy S24', description: 'Premium Android smartphone with AI features, stunning display and pro-grade camera.', price: 849, originalPrice: 949, category: 'Electronics', brand: 'Samsung', image: 'https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=400', stock: 40, featured: true, discount: 10, rating: 4.6, numReviews: 98 },
  { name: 'Sony WH-1000XM5 Headphones', description: 'Industry-leading noise canceling wireless headphones with 30hr battery life.', price: 299, originalPrice: 349, category: 'Electronics', brand: 'Sony', image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400', stock: 75, featured: true, discount: 14, rating: 4.9, numReviews: 210 },
  { name: 'MacBook Air M3', description: 'Supercharged by M3 chip. Up to 18-hour battery. Fanless design, incredibly thin.', price: 1099, originalPrice: 1199, category: 'Electronics', brand: 'Apple', image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400', stock: 30, featured: true, discount: 8, rating: 4.9, numReviews: 176 },
  { name: 'Nike Air Max 270', description: 'Lightweight and comfortable running shoes with Air Max cushioning for all-day wear.', price: 129, originalPrice: 159, category: 'Footwear', brand: 'Nike', image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400', stock: 100, featured: true, discount: 18, rating: 4.5, numReviews: 89 },
  { name: 'Adidas Ultraboost 23', description: 'Responsive running shoes with BOOST midsole technology for energy return.', price: 149, originalPrice: 179, category: 'Footwear', brand: 'Adidas', image: 'https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=400', stock: 80, featured: false, discount: 16, rating: 4.4, numReviews: 67 },
  { name: "Levi's 501 Original Jeans", description: 'The original straight fit jean. Iconic since 1873. Button fly, 100% cotton.', price: 69, originalPrice: 89, category: 'Clothing', brand: "Levi's", image: 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=400', stock: 120, featured: false, discount: 22, rating: 4.3, numReviews: 145 },
  { name: 'The North Face Jacket', description: 'Waterproof and windproof jacket ideal for outdoor adventures and urban use.', price: 199, originalPrice: 249, category: 'Clothing', brand: 'The North Face', image: 'https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?w=400', stock: 60, featured: true, discount: 20, rating: 4.7, numReviews: 92 },
  { name: 'Instant Pot Duo 7-in-1', description: 'Multi-use pressure cooker, slow cooker, rice cooker, steamer, saute, yogurt maker.', price: 79, originalPrice: 99, category: 'Home & Kitchen', brand: 'Instant Pot', image: 'https://images.unsplash.com/photo-1585515320310-259814833e62?w=400', stock: 45, featured: false, discount: 20, rating: 4.6, numReviews: 312 },
  { name: 'Dyson V15 Vacuum', description: 'Powerful cordless vacuum with laser dust detection and LCD screen for real-time reporting.', price: 649, originalPrice: 749, category: 'Home & Kitchen', brand: 'Dyson', image: 'https://images.unsplash.com/photo-1558317374-067fb5f30001?w=400', stock: 25, featured: false, discount: 13, rating: 4.8, numReviews: 78 },
  { name: 'Fitbit Charge 6', description: 'Advanced fitness tracker with built-in GPS, heart rate monitoring and 7-day battery.', price: 159, originalPrice: 179, category: 'Electronics', brand: 'Fitbit', image: 'https://images.unsplash.com/photo-1575311373937-040b8e1fd5b6?w=400', stock: 55, featured: false, discount: 11, rating: 4.3, numReviews: 134 },
  { name: 'Harry Potter Box Set', description: 'Complete 7-book collection of the beloved Harry Potter series by J.K. Rowling.', price: 49, originalPrice: 69, category: 'Books', brand: 'Bloomsbury', image: 'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=400', stock: 200, featured: false, discount: 28, rating: 4.9, numReviews: 445 },
];

const seed = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Connected to MongoDB');

    // Clear all collections
    await User.deleteMany();
    await Product.deleteMany();
    await Order.deleteMany();
    await Cart.deleteMany();
    console.log('Cleared existing data');

    // Create users
    const hashedAdmin = await bcrypt.hash('admin123', 10);
    const hashedUser = await bcrypt.hash('user123', 10);
    const [adminUser, normalUser, user2] = await User.insertMany([
      { name: 'Admin User', email: 'admin@shopez.com', password: hashedAdmin, role: 'admin', phone: '+1 800 000 0000' },
      { name: 'John Doe', email: 'john@shopez.com', password: hashedUser, role: 'user', phone: '+1 234 567 8901' },
      { name: 'Jane Smith', email: 'jane@shopez.com', password: hashedUser, role: 'user', phone: '+1 234 567 8902' },
    ]);
    console.log('Users created');

    // Create products
    const createdProducts = await Product.insertMany(products);
    console.log('Products created:', createdProducts.length);

    // Create sample orders
    await Order.insertMany([
      {
        user: normalUser._id,
        items: [
          { product: createdProducts[0]._id, name: createdProducts[0].name, image: createdProducts[0].image, price: createdProducts[0].price, quantity: 1 },
          { product: createdProducts[2]._id, name: createdProducts[2].name, image: createdProducts[2].image, price: createdProducts[2].price, quantity: 2 },
        ],
        shippingAddress: { street: '123 Main St', city: 'New York', state: 'NY', zip: '10001', country: 'US' },
        paymentMethod: 'Card',
        paymentStatus: 'paid',
        orderStatus: 'delivered',
        itemsPrice: 1597,
        shippingPrice: 0,
        totalPrice: 1597,
        paidAt: new Date(),
        deliveredAt: new Date(),
      },
      {
        user: user2._id,
        items: [
          { product: createdProducts[3]._id, name: createdProducts[3].name, image: createdProducts[3].image, price: createdProducts[3].price, quantity: 1 },
        ],
        shippingAddress: { street: '456 Oak Ave', city: 'Los Angeles', state: 'CA', zip: '90001', country: 'US' },
        paymentMethod: 'COD',
        paymentStatus: 'pending',
        orderStatus: 'processing',
        itemsPrice: 1099,
        shippingPrice: 0,
        totalPrice: 1099,
      },
      {
        user: normalUser._id,
        items: [
          { product: createdProducts[4]._id, name: createdProducts[4].name, image: createdProducts[4].image, price: createdProducts[4].price, quantity: 1 },
          { product: createdProducts[6]._id, name: createdProducts[6].name, image: createdProducts[6].image, price: createdProducts[6].price, quantity: 1 },
        ],
        shippingAddress: { street: '123 Main St', city: 'New York', state: 'NY', zip: '10001', country: 'US' },
        paymentMethod: 'UPI',
        paymentStatus: 'paid',
        orderStatus: 'shipped',
        itemsPrice: 198,
        shippingPrice: 9.99,
        totalPrice: 207.99,
        paidAt: new Date(),
      },
    ]);
    console.log('Sample orders created');

    console.log('\n========================================');
    console.log('  Seed data inserted successfully!');
    console.log('========================================');
    console.log('  Admin : admin@shopez.com / admin123');
    console.log('  User  : john@shopez.com  / user123');
    console.log('  User  : jane@shopez.com  / user123');
    console.log('========================================\n');
    process.exit(0);
  } catch (err) {
    console.error('Seed error:', err.message);
    process.exit(1);
  }
};

seed();
