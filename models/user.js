const mongoose = require('mongoose');

const userschema = new mongoose.Schema({
roll_number: { type: String, unique: true, required: true },
name: { type: String, required: true },
email: { type: String, unique: true, required: true },
password: { type: String, required: true },
mobile: { type: String, required: true },
address: { type: String, required: true },
class: { type: String, required: true },
role: { type: String, enum: ['student', 'admin'], default: 'student' }
}, {
timestamps: true
});

module.exports = mongoose.model('user', userschema);