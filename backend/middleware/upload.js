const multer = require("multer");
const path = require("path");
const fs = require("fs");

let storage;

if (process.env.CLOUDINARY_CLOUD_NAME && process.env.CLOUDINARY_API_KEY && process.env.CLOUDINARY_API_SECRET) {
  const { CloudinaryStorage } = require("multer-storage-cloudinary");
  const cloudinary = require("../config/cloudinary");

  storage = new CloudinaryStorage({
    cloudinary: cloudinary,
    params: {
      folder: "complaints", // Cloudinary folder name
      allowed_formats: ["jpg", "jpeg", "png"],
    },
  });
} else {
  // Ensure local uploads directory exists
  const uploadsDir = path.join(__dirname, "../uploads");
  if (!fs.existsSync(uploadsDir)) {
    fs.mkdirSync(uploadsDir, { recursive: true });
  }

  storage = multer.diskStorage({
    destination: function (req, file, cb) {
      cb(null, uploadsDir);
    },
    filename: function (req, file, cb) {
      const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
      cb(null, file.fieldname + "-" + uniqueSuffix + path.extname(file.originalname));
    }
  });
}

const multerUpload = multer({ storage });

const upload = {
  single: (fieldName) => {
    return [
      multerUpload.single(fieldName),
      (req, res, next) => {
        if (req.file && !(process.env.CLOUDINARY_CLOUD_NAME && process.env.CLOUDINARY_API_KEY && process.env.CLOUDINARY_API_SECRET)) {
          req.file.path = `${req.protocol}://${req.get("host")}/uploads/${req.file.filename}`;
        }
        next();
      }
    ];
  }
};

module.exports = upload;
