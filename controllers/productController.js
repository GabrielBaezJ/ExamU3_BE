const Product = require('../models/Product');

// Display the product input form
exports.getProductForm = (req, res) => {
    res.render('productForm', { 
        title: 'Product Price Calculator' 
    });
};

// Calculate total price and save to database
exports.calculateTotalPrice = async (req, res) => {
    try {
        const {
            product1Name, product1Price,
            product2Name, product2Price,
            product3Name, product3Price,
            product4Name, product4Price,
            product5Name, product5Price
        } = req.body;

        // Convert prices to numbers
        const price1 = parseFloat(product1Price) || 0;
        const price2 = parseFloat(product2Price) || 0;
        const price3 = parseFloat(product3Price) || 0;
        const price4 = parseFloat(product4Price) || 0;
        const price5 = parseFloat(product5Price) || 0;

        // Calculate total price
        const totalPrice = price1 + price2 + price3 + price4 + price5;

        // Create products array
        const productsArray = [
            { name: product1Name, price: price1 },
            { name: product2Name, price: price2 },
            { name: product3Name, price: price3 },
            { name: product4Name, price: price4 },
            { name: product5Name, price: price5 }
        ];

        // Create new product document with array structure
        const newProduct = new Product({
            products: productsArray,
            totalPrice: totalPrice
        });

        // Save to database
        await newProduct.save();

        console.log('Saved to MongoDB:', JSON.stringify(newProduct, null, 2));

        // Render result page
        res.render('result', {
            title: 'Calculation Result',
            products: productsArray,
            totalPrice: totalPrice,
            savedId: newProduct._id
        });

    } catch (error) {
        console.error('Error calculating total price:', error);
        res.status(500).render('error', {
            title: 'Error',
            message: 'An error occurred while processing your request',
            error: error
        });
    }
};

// Display all saved calculations
exports.getAllCalculations = async (req, res) => {
    try {
        const calculations = await Product.find().sort({ createdAt: -1 });
        
        res.render('allCalculations', {
            title: 'All Calculations',
            calculations: calculations
        });

    } catch (error) {
        console.error('Error fetching calculations:', error);
        res.status(500).render('error', {
            title: 'Error',
            message: 'An error occurred while fetching calculations',
            error: error
        });
    }
};

// ============= API REST ENDPOINTS =============

// API: Get all products (JSON)
exports.apiGetAllProducts = async (req, res) => {
    try {
        const products = await Product.find().sort({ createdAt: -1 });
        
        res.json({
            success: true,
            count: products.length,
            data: products
        });

    } catch (error) {
        console.error('Error fetching products:', error);
        res.status(500).json({
            success: false,
            error: error.message
        });
    }
};

// API: Get totals (total products purchased and total price)
exports.apiGetTotals = async (req, res) => {
    try {
        const allCalculations = await Product.find();
        
        // Calculate total number of products purchased (5 products per calculation)
        const totalProductsPurchased = allCalculations.length * 5;
        
        // Calculate total price of all purchases
        const totalPrice = allCalculations.reduce((sum, calc) => sum + calc.totalPrice, 0);
        
        res.json({
            success: true,
            data: {
                totalProductsPurchased: totalProductsPurchased,
                totalPrice: totalPrice.toFixed(2),
                numberOfPurchases: allCalculations.length,
                averagePurchasePrice: allCalculations.length > 0 
                    ? (totalPrice / allCalculations.length).toFixed(2) 
                    : 0
            }
        });

    } catch (error) {
        console.error('Error calculating totals:', error);
        res.status(500).json({
            success: false,
            error: error.message
        });
    }
};

// API: Create new product calculation (POST)
exports.apiCreateProduct = async (req, res) => {
    try {
        const { products } = req.body;
        
        // Validate that exactly 5 products are provided
        if (!products || products.length !== 5) {
            return res.status(400).json({
                success: false,
                error: 'You must provide exactly 5 products'
            });
        }
        
        // Calculate total price
        const totalPrice = products.reduce((sum, product) => sum + parseFloat(product.price), 0);
        
        // Create new product document
        const newProduct = new Product({
            products: products,
            totalPrice: totalPrice
        });
        
        // Save to database
        await newProduct.save();
        
        res.status(201).json({
            success: true,
            message: 'Products saved successfully',
            data: newProduct
        });

    } catch (error) {
        console.error('Error creating product:', error);
        res.status(500).json({
            success: false,
            error: error.message
        });
    }
};
