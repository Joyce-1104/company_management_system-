const prisma = require("../config/db");
const cloudinary = require("../config/cloudinary");
const streamifier = require("streamifier");

// CREATE NEW COMPANY
exports.createCompany = async (data) => {
  return await prisma.company.create({ data });
};

// GET COMPANY BY ID
exports.getCompany = async (id) => {
  return await prisma.company.findUnique({ where: { id: Number(id) } });
};

// UPDATE COMPANY
exports.updateCompany = async (id, data) => {
  return await prisma.company.update({
    where: { id: Number(id) },
    data,
  });
};

// UPLOAD LOGO TO CLOUDINARY
exports.uploadLogo = async (file, companyId) => {
  return new Promise(async (resolve, reject) => {
    const uploadStream = cloudinary.uploader.upload_stream(
      { folder: "company_logos" },
      async (err, result) => {
        if (err) return reject(err);

        const updated = await prisma.company.update({
          where: { id: Number(companyId) },
          data: { logoUrl: result.secure_url },
        });

        resolve(updated);
      }
    );

    streamifier.createReadStream(file.buffer).pipe(uploadStream);
  });
};
