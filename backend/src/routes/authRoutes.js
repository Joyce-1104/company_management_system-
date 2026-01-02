const express = require('express');
const router = express.Router();
const { register, login } = require('../controllers/authController');
const { body } = require('express-validator');

router.post('/register', [
  body('email').isEmail(),
  body('password').isLength({ min: 6 }),
  body('full_name').notEmpty(),
  body('mobile_no').notEmpty()
], register);

router.post('/login', login);
router.post("/firebase-signin", firebaseSignin);


module.exports = router;
