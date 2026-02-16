const order = require('../models/order');
const kit = require('../models/kit');

exports.getsummary = async (req, res) => {
try {
const orders = await order.find({ payment_status: 'paid' }).populate('items.kit');

let total_revenue = 0;
let kit_sales = 0;
let notebook_sales = 0;

orders.forEach(o => {
total_revenue += (o.total_amount || 0);
o.items.forEach(item => {
if (item.kit) {
if (item.kit.category === 'kit') kit_sales += (item.quantity || 0);
if (item.kit.category === 'notebook') notebook_sales += (item.quantity || 0);
}
});
});

res.json({
total_revenue,
kit_sales,
notebook_sales,
total_orders: orders.length
});
} catch (err) {
res.status(500).json({ error: err.message });
}
};

exports.getremaining = async (req, res) => {
try {
const kits = await kit.find();
const total_remaining = kits.reduce((acc, k) => acc + (k.stock || 0), 0);
res.json({ total_remaining_sets: total_remaining });
} catch (err) {
res.status(500).json({ error: err.message });
}
};

exports.getclasssummary = async (req, res) => {
try {
const { classname } = req.params;

// Since 'class' is in the User model, we populate user and filter
const orders = await order.find({ payment_status: 'paid' })
.populate({
path: 'user',
match: { class: classname }
})
.populate('items.kit');

// Filter out orders that don't belong to the class
const classorders = orders.filter(o => o.user !== null);

let total_revenue = 0;
let kit_sales = 0;
let notebook_sales = 0;

classorders.forEach(o => {
total_revenue += (o.total_amount || 0);
o.items.forEach(item => {
if (item.kit) {
if (item.kit.category === 'kit') kit_sales += (item.quantity || 0);
if (item.kit.category === 'notebook') notebook_sales += (item.quantity || 0);
}
});
});

res.json({
classname,
total_orders: classorders.length,
total_revenue,
kit_sales,
notebook_sales
});
} catch (err) {
res.status(500).json({ error: err.message });
}
};