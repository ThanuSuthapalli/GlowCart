const express = require('express');
const router = express.Router();
const {
    getStoreStats,
    getStoreCustomers,
    getStoreOrders
} = require('../controllers/storeAdminController');

// All routes are prefixed with /api/store-admin
router.get('/stats/:storeId', getStoreStats);
router.get('/customers/:storeId', getStoreCustomers);
router.get('/orders/:storeId', getStoreOrders);

module.exports = router;
