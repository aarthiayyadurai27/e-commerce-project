const express = require('express');
const cors = require('cors');
const sequelize = require('./models/index');
require('./models/models'); // Load models

const authRoutes = require('./routes/auth');
const productRoutes = require('./routes/products');
const orderRoutes = require('./routes/orders');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/products', productRoutes);
app.use('/api/orders', orderRoutes);

// Sync DB and Seed Data
sequelize.sync({ force: true }).then(async () => {
  console.log('Database synced (reset for dev)');
  
  // Seed admin user
  const bcrypt = require('bcryptjs');
  const { User, Product } = require('./models/models');
  
  await User.create({
    username: 'Admin',
    email: 'admin@shop.com',
    password: await bcrypt.hash('admin123', 10),
    role: 'admin'
  });

  // Seed some products
  await Product.bulkCreate([
    {
      name: 'Ceramic Pour-Over Coffee Maker',
      description: 'Hand-crafted ceramic coffee maker for the perfect morning brew. Minimalist design.',
      price: 45.00,
      imageUrl: 'https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&q=80&w=800',
      stock: 15
    },
    {
      name: 'Organic Cotton Throw Blanket',
      description: 'Ultra-soft, sustainably sourced organic cotton throw. Perfect for cozy evenings.',
      price: 85.00,
      imageUrl: 'https://images.unsplash.com/photo-1583847268964-b28e5f1746f3?auto=format&fit=crop&q=80&w=800',
      stock: 8
    },
    {
      name: 'Aesthetic Desk Organizer',
      description: 'Keep your workspace tidy with this wooden desk organizer featuring modular compartments.',
      price: 32.50,
      imageUrl: 'https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?auto=format&fit=crop&q=80&w=800',
      stock: 20
    }
  ]);

  console.log('Seed data inserted');

  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
}).catch(err => console.error('DB Sync Error:', err));
