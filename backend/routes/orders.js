const express = require('express');
const router = express.Router();
const { createOrder, getMyOrders, getOrder, getAllOrders, updateOrderStatus, getDashboardStats } = require('../controllers/orderController');
const { protect, adminOnly } = require('../middleware/auth');

router.get('/admin/stats', protect, adminOnly, getDashboardStats);
router.get('/admin/all', protect, adminOnly, getAllOrders);
router.post('/', protect, createOrder);
router.get('/my', protect, getMyOrders);
router.get('/:id', protect, getOrder);
router.put('/:id/status', protect, adminOnly, updateOrderStatus);

module.exports = router;
