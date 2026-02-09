const express = require('express');
const router = express.Router();
const productController = require('../controllers/productController');

// ============= WEB ROUTES (HTML) =============
// Route to display the product form
router.get('/', productController.getProductForm);

// Route to calculate total price and save to database
router.post('/calculate', productController.calculateTotalPrice);

// Route to view all calculations
router.get('/calculations', productController.getAllCalculations);

// ============= API REST ROUTES (JSON) =============
// API: Get all products
router.get('/api/products', productController.apiGetAllProducts);

// API: Get totals (total products purchased and total price)
router.get('/api/products/totals', productController.apiGetTotals);

// API: Create new product calculation
router.post('/api/products', productController.apiCreateProduct);

module.exports = router;
