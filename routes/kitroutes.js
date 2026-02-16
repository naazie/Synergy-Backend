const express = require('express');
const router = express.Router();
const kitcontroller = require('../controllers/kitcontroller');

router.get('/', kitcontroller.getallkits);
router.post('/add', kitcontroller.addkit); // Later you can add admin protection here

module.exports = router;