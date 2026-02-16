const user = require('../models/user');

// GET /api/users -> List all users (Admin view)
exports.getallusers = async (req, res) => {
try {
const users = await user.find().select('-password');
res.json(users);
} catch (err) {
res.status(500).json({ error: err.message });
}
};

// GET /api/users/profile/:id -> Get specific student info
exports.getprofile = async (req, res) => {
try {
const founduser = await user.findById(req.params.id).select('-password');
if (!founduser) return res.status(404).json({ msg: 'User not found' });
res.json(founduser);
} catch (err) {
res.status(500).json({ error: err.message });
}
};

// PUT /api/users/:id -> Update student details
exports.updateuser = async (req, res) => {
try {
const updateduser = await user.findByIdAndUpdate(
req.params.id,
{ $set: req.body },
{ new: true }
).select('-password');
res.json(updateduser);
} catch (err) {
res.status(500).json({ error: err.message });
}
};