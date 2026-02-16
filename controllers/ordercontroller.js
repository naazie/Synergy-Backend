const order = require('../models/order');
const kit = require('../models/kit');

exports.createorder = async (req, res) => {
try {
const { items } = req.body;
let total_amount = 0;

// 1. Validate items and calculate total
for (let item of items) {
const kititem = await kit.findById(item.kit);
if (!kititem) return res.status(404).json({ msg: 'item not found' });

// Check if enough stock is available
if (kititem.stock < item.quantity) {
return res.status(400).json({ msg: 'not enough stock for ' + kititem.name });
}

total_amount += kititem.price * item.quantity;

// 2. Decrement the stock quantity in the database
kititem.stock -= item.quantity;
await kititem.save();
}

// 4. Save the order with your required fields
const neworder = new order({
user: req.user.id,
items,
total_amount,
payment_status: 'unpaid',
status: 'pending'
});

await neworder.save();
res.status(201).json(neworder);

} catch (err) {
res.status(500).json({ error: err.message });
}
};

exports.getuserorders = async (req, res) => {
try {
const orders = await order.find({ user: req.user.id }).populate('items.kit');
res.json(orders);
} catch (err) {
res.status(500).json({ error: err.message });
}
};