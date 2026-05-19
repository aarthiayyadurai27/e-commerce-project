const express = require('express');
const { Order, OrderItem, Product } = require('../models/models');
const { auth, adminAuth } = require('../middleware/auth');
const sequelize = require('../models/index');
const router = express.Router();

// User: Create an order
router.post('/', auth, async (req, res) => {
  const transaction = await sequelize.transaction();
  try {
    const { items } = req.body; // [{ productId, quantity }]
    if (!items || items.length === 0) return res.status(400).json({ error: 'Cart is empty' });

    let totalAmount = 0;
    const orderItemsData = [];

    // Verify stock and calculate total
    for (let item of items) {
      const product = await Product.findByPk(item.productId, { transaction });
      if (!product) throw new Error(`Product ${item.productId} not found`);
      if (product.stock < item.quantity) throw new Error(`Insufficient stock for ${product.name}`);

      totalAmount += product.price * item.quantity;
      orderItemsData.push({
        productId: product.id,
        quantity: item.quantity,
        price: product.price
      });

      // Reduce stock
      await product.update({ stock: product.stock - item.quantity }, { transaction });
    }

    // Create Order
    const order = await Order.create({
      userId: req.user.id,
      totalAmount,
      status: 'pending'
    }, { transaction });

    // Create Order Items
    for (let itemData of orderItemsData) {
      await OrderItem.create({
        ...itemData,
        orderId: order.id
      }, { transaction });
    }

    await transaction.commit();
    res.status(201).json(order);
  } catch (error) {
    await transaction.rollback();
    res.status(400).json({ error: error.message || 'Server error' });
  }
});

// User: Get own orders
router.get('/my-orders', auth, async (req, res) => {
  try {
    const orders = await Order.findAll({
      where: { userId: req.user.id },
      include: [{ model: OrderItem, include: [Product] }],
      order: [['createdAt', 'DESC']]
    });
    res.json(orders);
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

// Admin: Get all orders
router.get('/admin/all', adminAuth, async (req, res) => {
  try {
    const orders = await Order.findAll({
      include: [{ model: OrderItem, include: [Product] }],
      order: [['createdAt', 'DESC']]
    });
    res.json(orders);
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

// Admin: Update order status
router.put('/:id/status', adminAuth, async (req, res) => {
  try {
    const { status } = req.body;
    const order = await Order.findByPk(req.params.id);
    if (!order) return res.status(404).json({ error: 'Order not found' });

    await order.update({ status });
    res.json(order);
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;
