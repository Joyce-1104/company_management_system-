const companyService = require("../services/companyService");

// CREATE company profile for logged-in user
exports.createCompanyProfile = async (req, res) => {
  try {
    const ownerId = req.user.id;
    const company = await companyService.createCompany({ ...req.body, owner_id: ownerId });
    res.status(201).json({ success: true, data: company });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// GET logged-in user's company
exports.getProfile = async (req, res) => {
  try {
    const ownerId = req.user.id;
    const company = await companyService.getCompanyByOwner(ownerId);
    res.status(200).json({ success: true, data: company });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// UPDATE logged-in user's company
exports.updateProfile = async (req, res) => {
  try {
    const ownerId = req.user.id;
    const company = await companyService.updateCompanyByOwner(ownerId, req.body);
    res.status(200).json({ success: true, data: company });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// UPLOAD logo
exports.uploadLogo = async (req, res) => {
  try {
    if (!req.file)
      return res.status(400).json({ success: false, message: "No file uploaded" });

    const ownerId = req.user.id;
    const uploaded = await companyService.uploadLogo(req.file, ownerId);

    res.status(200).json({ success: true, data: uploaded });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// UPLOAD banner
exports.uploadBanner = async (req, res) => {
  try {
    if (!req.file)
      return res.status(400).json({ success: false, message: "No file uploaded" });

    const ownerId = req.user.id;
    const uploaded = await companyService.uploadBanner(req.file, ownerId);

    res.status(200).json({ success: true, data: uploaded });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};
const { getCompanyByOwner } = require("../models/companyModel");

exports.getMyCompany = async (req, res) => {
  try {
    const owner_id = req.user.id; // user ID from JWT
    const company = await getCompanyByOwner(owner_id);

    res.json({ success: true, company });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};


