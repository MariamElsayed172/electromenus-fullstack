const mongoose = require('mongoose');

const OrderSchema = new mongoose.Schema({
    userId: { type: String, required: true },
    items: Array,
    total: Number,
    payment: Object,
    status: { type: String, default: 'preparing' },
    date: { type: String, default: () => new Date().toLocaleString() }
}, { timestamps: true });

module.exports = mongoose.model('Order', OrderSchema);