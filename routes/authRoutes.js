const express = require('express');
const router = express.Router();
const authController = require('../controllers/authControllers');


router.post('/register', authController.register);
router.post('/login', authController.login);
router.get('/logout', authController.logout);

 
// // ✅ Récupérer l’utilisateur connecté
// router.get("/me", authController, async (req, res) => {
//   try {
//     const user = await User.findById(req.user.id).select("-password");
//     res.json({ user });
//   } catch (error) {
//     res.status(500).json({ message: "Erreur serveur" });
//   }
// });

module.exports = router;
