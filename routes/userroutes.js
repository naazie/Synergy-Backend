const express = require('express');
const router = express.Router();
const usercontroller = require('../controllers/usercontroller');
const auth = require('../middleware/auth');

router.get('/', auth, usercontroller.getallusers);
router.get('/profile/:id', auth, usercontroller.getprofile);
router.put('/:id', auth, usercontroller.updateuser);

module.exports = router;