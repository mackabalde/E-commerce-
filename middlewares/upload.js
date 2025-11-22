const multer = require("multer");
const path = require("path");
const fs = require("fs");

// Vérifier si le dossier existe sinon le créer
const uploadDir = path.join(__dirname, "../uploads/products");
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

// Configuration du stockage
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadDir); // dossier de destination
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
    cb(null, uniqueSuffix + path.extname(file.originalname)); 
  },
});

// Filtrer les fichiers : uniquement images
const fileFilter = (req, file, cb) => {
  const allowedTypes = /jpeg|jpg|png|webp/;
  const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());
  const mimetype = allowedTypes.test(file.mimetype);

  if (extname && mimetype) {
    cb(null, true);
  } else {
    cb(new Error("Seules les images (jpeg, jpg, png, webp) sont autorisées !"));
  }
};

// Initialisation de Multer
const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 }, // max 2Mo
  fileFilter,
});

module.exports = upload;
