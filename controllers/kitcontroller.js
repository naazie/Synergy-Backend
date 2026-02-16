const kit = require('../models/kit');

// Get all kits and notebooks
exports.getallkits = async (req, res) => {
try {
const kits = await kit.find();
res.json(kits);
} catch (err) {
res.status(500).json({ error: err.message });
}
};

// Add a new kit (Admin only logic)
exports.addkit = async (req, res) => {
try {
const { name, description, price, stock, category } = req.body;
const newkit = new kit({ name, description, price, stock, category });
await newkit.save();
res.status(201).json(newkit);
} catch (err) {
res.status(500).json({ error: err.message });
}
};

exports.getremaining = async (req, res) => {
try {
const kits = await kit.find();
const remaining = kits.reduce((acc, k) => acc + k.stock, 0);
res.json({ total_remaining_sets: remaining });
} catch (err) {
res.status(500).json({ error: err.message });
}
};