const user = require('../models/user');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

// Register a new student
exports.register = async (req, res) => {
try {
const { roll_number, name, email, password, mobile, address, class: studentClass } = req.body;

    // Check if user already exists
    let existingUser = await user.findOne({ roll_number });
    if (existingUser) return res.status(400).json({ msg: 'User already exists' });

    // Hash the password
    const salt = await bcrypt.genSalt(10);
    const hashedpassword = await bcrypt.hash(password, salt);

    // Create user
    const newuser = new user({
        roll_number,
        name,
        email,
        password: hashedpassword,
        mobile,
        address,
        class: studentClass
    });

    await newuser.save();
    res.status(201).json({ msg: 'User registered successfully' });
} catch (err) {
    res.status(500).json({ error: err.message });
}
};

// Login student
exports.login = async (req, res) => {
try {
const { roll_number, password } = req.body;

    const founduser = await user.findOne({ roll_number });
    if (!founduser) return res.status(400).json({ msg: 'Invalid Credentials' });

    const ismatch = await bcrypt.compare(password, founduser.password);
    if (!ismatch) return res.status(400).json({ msg: 'Invalid Credentials' });

    const token = jwt.sign({ id: founduser._id, role: founduser.role }, process.env.JWT_SECRET, { expiresIn: '1d' });

    res.json({
        token,
        user: { id: founduser._id, name: founduser.name, role: founduser.role }
    });
} catch (err) {
    res.status(500).json({ error: err.message });
}
};