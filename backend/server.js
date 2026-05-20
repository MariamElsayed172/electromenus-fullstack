require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./src/config/db');

// Import Routes
const authRoutes = require('./src/routes/authRoutes');
const productRoutes = require('./src/routes/productRoutes');
const orderRoutes = require('./src/routes/orderRoutes');

const app = express();
const PORT = process.env.PORT || 5000;

connectDB();

app.use(cors());
app.use(express.json());

// Apply Routes
app.use('/api', authRoutes);
app.use('/api/products', productRoutes);
app.use('/api/orders', orderRoutes);

// Seed initial data
const User = require('./src/models/User');
const Product = require('./src/models/Product');
const seedDatabase = async () => {
    const adminExists = await User.findOne({ email: 'admin@electro.pi' });
    if (!adminExists) {
        await User.create({ email: 'admin@electro.pi', password: 'admin', role: 'admin', name: 'System Admin' });
        await User.create({ email: 'user@electro.pi', password: 'user', role: 'user', name: 'Test Customer' });
        await Product.insertMany([
            {
                nameEn: 'Burger', nameAr: 'برجر',
                price: 150, category: 'burgers',
                image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500&h=500&fit=crop'
            },
            {
                nameEn: 'Pizza', nameAr: 'بيتزا',
                price: 220, category: 'pizza',
                image: 'https://images.unsplash.com/photo-1513104890e38-7c73143873b1?w=500&h=500&fit=crop'
            },
            {
                nameEn: 'Pasta', nameAr: 'باستا',
                price: 150, category: 'pasta',
                image: 'https://images.unsplash.com/photo-1555949258-eb67b1ef0ceb?w=500&h=500&fit=crop'
            },
            {
                nameEn: 'Cola', nameAr: 'كولا',
                price: 45, category: 'drinks',
                image: 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?w=500&h=500&fit=crop'
            },
            {
                nameEn: 'Cheesecake', nameAr: 'تشيز كيك',
                price: 120, category: 'desserts',
                image: 'https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=500&h=500&fit=crop'
            },
            {
                nameEn: 'Chicken Burger', nameAr: 'برجر الدجاج',
                price: 130, category: 'burgers',
                image: 'https://images.unsplash.com/photo-1596956470007-2bf6095e7e16?w=500&h=500&fit=crop'
            },
        ]);
        console.log('Database seeded with initial mock data');
    }
};
seedDatabase();

app.listen(PORT, () => console.log(`Backend API running on http://localhost:${PORT}`));
