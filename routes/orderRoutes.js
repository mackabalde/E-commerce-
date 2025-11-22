const express = require('express');
const router = express.Router();
const orderCtrl = require('../controllers/orderController');
const { requireAuth, checkUserRole } = require('../middlewares/authMiddleware');

// Client
router.post('/createOrder', requireAuth, checkUserRole('client'), orderCtrl.createOrder);
router.get('/clientOrders', requireAuth, checkUserRole('client'), orderCtrl.getClientOrders);
// ✅ Annuler une commande (client)
router.patch('/cancel/:id', requireAuth, checkUserRole('client'), orderCtrl.cancelOrder);

// Producteur
router.get('/productOrders', requireAuth, checkUserRole('producteur'), orderCtrl.getProducerOrders);
router.put('/status/:id', requireAuth, orderCtrl.updateOrderStatus);

module.exports = router;
