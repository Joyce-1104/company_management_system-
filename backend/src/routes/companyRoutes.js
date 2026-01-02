const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const multer = require('multer');
const upload = multer({ storage: multer.memoryStorage() });

const {
  createCompanyProfile,
  getProfile,
  updateProfile,
  uploadLogo,
  uploadBanner
} = require('../controllers/companyController');

router.post('/register', auth, createCompanyProfile);
router.get('/profile', auth, getProfile);
router.put('/profile', auth, updateProfile);
router.post('/upload-logo', auth, upload.single('file'), uploadLogo);
router.post('/upload-banner', auth, upload.single('file'), uploadBanner);

module.exports = router;
const { getMyCompany } = require("../controllers/companyController");

router.get("/me", auth, getMyCompany);
