const express = require('express');
const router = express.Router();
const dashboardcontroller = require('../controllers/dashboardcontroller');
const auth = require('../middleware/auth');

// This route returns total_revenue, kit_sales, and notebook_sales
router.get('/summary', auth, dashboardcontroller.getsummary);

// This route returns the "Remaining Sets" stock count
router.get('/remaining', auth, dashboardcontroller.getremaining);

// This route returns stats filtered by class, e.g., /api/dashboard/class/10-A
router.get('/class/:classname', auth, dashboardcontroller.getclasssummary);

module.exports = router;