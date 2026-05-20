const User = require('../models/User');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const login = async (req, res) => {
    try {
        const { email, password } = req.body;
        const user = await User.findOne({ email });

        if (!user || !(await bcrypt.compare(password, user.password))) {
            return res.status(401).json({ success: false, message: 'invalidCreds' });
        }

        const token = jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, { expiresIn: '1d' });
        res.json({ success: true, role: user.role, name: user.name, token });
    } catch (err) {
        res.status(500).json({ success: false, message: 'Server error' });
    }
};

const signup = async (req, res) => {
    try {
        const { name, email, password } = req.body;
        if (await User.findOne({ email })) {
            return res.status(400).json({ success: false, message: 'emailExists' });
        }

        const newUser = await User.create({ name, email, password, role: 'user' });
        const token = jwt.sign({ id: newUser._id, role: newUser.role }, process.env.JWT_SECRET, { expiresIn: '1d' });

        res.status(201).json({ success: true, role: newUser.role, name: newUser.name, token });
    } catch (err) {
        res.status(500).json({ success: false, message: 'Server error' });
    }
};

module.exports = { login, signup };