const express = require('express');
const router = express.Router();
const ordercontroller = require('../controllers/ordercontroller');
const auth = require('../middleware/auth');

// Route to place a new order
router.post('/', auth, ordercontroller.createorder);

// Route for a student to see their own history
router.get('/myorders', auth, ordercontroller.getuserorders);

module.exports = router;