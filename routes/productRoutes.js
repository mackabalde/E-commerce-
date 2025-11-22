const express = require('express');
const router = express.Router();
const productCtrl = require('../controllers/productController');
const { requireAuth, checkUserRole } = require('../middlewares/authMiddleware');
const upload = require("../middlewares/upload");
// Public
router.get('/allProducts', productCtrl.getAllProducts);
router.get('/:id', productCtrl.getProductById);
// Créer un produit avec image
// router.post(
//   "/create",
//   requireAuth,
//   checkUserRole("producer"),
//   upload.single("image"), // champ du formulaire = "image"
//   productCtrl.createProduct
// );

module.exports = router;

// Producteur uniquement
router.post('/create', requireAuth, checkUserRole('producteur'), productCtrl.createProduct);
router.put('/update/:id', requireAuth, checkUserRole('producteur'), productCtrl.updateProduct);
router.delete('/delete/:id', requireAuth, checkUserRole('producteur'), productCtrl.deleteProduct);
router.get('/myProducts/:id', requireAuth, checkUserRole('producteur'), productCtrl.getMyProducts);

module.exports = router;
