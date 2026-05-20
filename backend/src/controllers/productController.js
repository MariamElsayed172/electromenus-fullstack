const Product = require('../models/Product');

const getProducts = async (req, res) => {
    try {
        const products = await Product.find();
        res.json(products.map(p => ({ ...p._doc, id: p._id })));
    } catch (err) {
        res.status(500).json({ message: 'Server error' });
    }
};

const createProduct = async (req, res) => {
    try {
        const newProduct = await Product.create(req.body);
        res.status(201).json({ ...newProduct._doc, id: newProduct._id });
    } catch (err) {
        res.status(500).json({ message: 'Server error' });
    }
};

const updateProduct = async (req, res) => {
    try {
        const updatedProduct = await Product.findByIdAndUpdate(
            req.params.id,
            req.body,
            { returnDocument: 'after' }
        );
        if (updatedProduct) res.json({ ...updatedProduct._doc, id: updatedProduct._id });
        else res.status(404).json({ message: 'Product not found' });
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