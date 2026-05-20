const Order = require('../models/Order');

const getOrders = async (req, res) => {
    try {
        const query = req.user.role === 'admin' ? {} : { userId: req.user.id };

        const orders = await Order.find(query).sort({ createdAt: -1 });
        res.json(orders.map(o => ({ ...o._doc, id: o._id })));
    } catch (err) {
        res.status(500).json({ message: 'Server error' });
    }
};

const createOrder = async (req, res) => {
    try {
        const orderData = { ...req.body, userId: req.user.id };

        const newOrder = await Order.create(orderData);
        res.status(201).json({ ...newOrder._doc, id: newOrder._id });
    } catch (err) {
        res.status(500).json({ message: 'Server error' });
    }
};

const updateOrderStatus = async (req, res) => {
    try {
        const updatedOrder = await Order.findByIdAndUpdate(
            req.params.id,
            { status: req.body.status },
            { returnDocument: 'after' }
        );
        if (updatedOrder) res.json({ ...updatedOrder._doc, id: updatedOrder._id });
        else res.status(404).json({ message: 'Order not found' });
    } catch (err) {
        res.status(500).json({ message: 'Server error' });
    }
};

module.exports = { getOrders, createOrder, updateOrderStatus };