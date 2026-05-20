const Product = require('../models/Product');

const getProducts = async (req, res) => {
    try {
        const products = await Product.find();
        res.json(products.map(p => {
            const obj = p.toObject();
            return { ...obj, id: obj._id };
        }));
    } catch (err) {
        res.status(500).json({ message: 'Server error' });
    }
};

const createProduct = async (req, res) => {
    try {
        const newProduct = await Product.create(req.body);
        const obj = newProduct.toObject();
        res.status(201).json({ ...obj, id: obj._id });
    } catch (err) {
        res.status(500).json({ message: 'Server error' });
    }
};

const updateProduct = async (req, res) => {
    try {
        const updatedProduct = await Product.findByIdAndUpdate(
            req.params.id, req.body, { returnDocument: 'after' }
        );
        if (updatedProduct) {
            const obj = updatedProduct.toObject();
            res.json({ ...obj, id: obj._id });
        } else {
            res.status(404).json({ message: 'Product not found' });
        }
    } catch (err) {
        res.status(500).json({ message: 'Server error' });
    }
};

const deleteProduct = async (req, res) => {
    try {
        await Product.findByIdAndDelete(req.params.id);
        res.json({ success: true });
    } catch (err) {
        res.status(500).json({ message: 'Server error' });
    }
};

module.exports = { getProducts, createProduct, updateProduct, deleteProduct };