const express = require('express');
const router = express.Router();
const { getStores, getUsers, createStore, getAllOrders, toggleAdminRole } = require('../controllers/adminController');
const { registerUser } = require('../controllers/authController');

// Super Admin Routes for Store Management
router.route('/stores').get(getStores).post(createStore);
router.route('/users').get(getUsers).post(registerUser);
router.route('/users/:id/role').put(toggleAdminRole);
router.route('/orders').get(getAllOrders);

module.exports = router;
