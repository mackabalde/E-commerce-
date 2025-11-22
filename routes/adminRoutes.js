
const adminRouter = require('express').Router();
const { getStats } = require('../controllers/adminController');
const {requireAuth, checkUserRole } = require('../middlewares/authMiddleware');
const adminController = require("../controllers/adminController"); // ✅ ajout

// Middleware pour protéger les routes admin

adminRouter.use(requireAuth);  // Authentifie l'utilisateur
adminRouter.use(checkUserRole('admin'));  // Vérifie qu'il est admin

// Routes dashboard
adminRouter.get('/stats', getStats);

//  Utilisateurs
adminRouter.get("/users",checkUserRole('admin'), adminController.getUsers);
adminRouter.delete("/user/:id",checkUserRole('admin'), adminController.deleteUser);

//  Produits
adminRouter.get("/products",checkUserRole('admin'), adminController.getProducts);
adminRouter.delete("/product/:id",checkUserRole('admin'), adminController.deleteProduct);
// // total des revenus
// adminRouter.get('/totalRevenue', adminController.getTotalRevenue);
// 📦 Gestion des commandes
adminRouter.get('/orders', adminController.getOrders);
adminRouter.delete("/order/:id", checkUserRole('admin'), adminController.deleteOrder);
module.exports = adminRouter;
