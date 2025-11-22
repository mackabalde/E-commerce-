const router = require('express').Router();
const Carts= require('../controllers/cartController');
const {requireAuth, checkUserRole } = require('../middlewares/authMiddleware');



// Routes panier
router.post('/add', requireAuth, checkUserRole('client'), Carts.addToCart);
router.get('/get', requireAuth, checkUserRole('client'), Carts.getCart);
router.delete('/delete/:productId', requireAuth, checkUserRole('client'), Carts.removeFromCart);
router.put("/update", requireAuth, checkUserRole('client'), Carts.updateCartItem);
module.exports = router;
