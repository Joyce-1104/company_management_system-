const { body, validationResult } = require('express-validator');
const sanitizeHtml = require('sanitize-html');
const bcrypt = require('bcrypt');
const admin = require('../config/firebase');
const { generateToken } = require('../utils/jwt');
const userModel = require('../models/userModel');

const saltRounds = 10;

async function register(req, res) {
  try {
    const { email, password, full_name, gender, mobile_no, signup_type } = req.body;
    const cleaned = {
      email: sanitizeHtml(email),
      full_name: sanitizeHtml(full_name),
      gender: sanitizeHtml(gender),
      mobile_no: sanitizeHtml(mobile_no),
      signup_type: sanitizeHtml(signup_type || 'e')
    };

    const existing = await userModel.findUserByEmail(cleaned.email);
    if (existing) return res.status(400).json({ success: false, message: 'User exists' });

    const userRecord = await admin.auth().createUser({
      email: cleaned.email,
      password,
      displayName: cleaned.full_name,
      phoneNumber: cleaned.mobile_no
    });

    const hash = await bcrypt.hash(password, saltRounds);
    const created = await userModel.createUser({
      email: cleaned.email,
      passwordHash: hash,
      full_name: cleaned.full_name,
      gender: cleaned.gender,
      mobile_no: cleaned.mobile_no,
      signup_type: cleaned.signup_type
    });

    return res.json({ success: true, data: created });
  } catch (err) {
    return res.status(500).json({ success: false, error: err.message });
  }
}

async function login(req, res) {
  try {
    const { email, password } = req.body;
    const user = await userModel.findUserByEmail(email);

    if (!user) return res.status(400).json({ success: false, message: 'Invalid credentials' });

    const valid = await bcrypt.compare(password, user.password);
    if (!valid) return res.status(400).json({ success: false, message: 'Invalid credentials' });

    const token = generateToken({ userId: user.id, email: user.email });
    return res.json({ success: true, token, data: user });
  } catch (err) {
    return res.status(500).json({ success: false, error: err.message });
  }
}

module.exports = { register, login };
