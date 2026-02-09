# Product Price Calculator - MVC Application

This is a web application built using the MVC (Model-View-Controller) architecture pattern that calculates the total price of five products and stores the results in a MongoDB database.

## Features

- ✅ MVC Architecture (Model-View-Controller)
- ✅ Calculate total price of 5 products
- ✅ Save calculations to MongoDB database
- ✅ View all previous calculations
- ✅ **REST API endpoints (JSON responses)**
- ✅ **Backend API for frontend integration**
- ✅ Responsive design with modern UI
- ✅ Form validation
- ✅ Error handling

## Project Structure

```
Baez_ExamU3_BE/
├── config/
│   └── database.js          # MongoDB connection configuration
├── controllers/
│   └── productController.js # Controller for product operations
├── models/
│   └── Product.js           # Product model (MongoDB schema)
├── routes/
│   └── productRoutes.js     # Application routes
├── views/
│   ├── productForm.ejs      # Form to input product data
│   ├── result.ejs           # Display calculation results
│   ├── allCalculations.ejs  # View all saved calculations
│   └── error.ejs            # Error page
├── public/
│   └── css/
│       └── style.css        # Application styles
├── server.js                # Main application entry point
├── package.json             # Project dependencies
└── README.md                # This file
```

## Installation

1. Install Node.js dependencies:
```bash
npm install
```

2. **IMPORTANT:** Configure your MongoDB URI in `config/database.js`:
   - Open the file `config/database.js`
   - Replace the `MONGODB_URI` value with your MongoDB connection string

Example:
```javascript
const MONGODB_URI = 'mongodb+srv://username:password@cluster.mongodb.net/productsDB';
```

## Running the Application

### Development Mode (with auto-restart):
```bash
npm run dev
```

### Production Mode:
```bash
npm start
```

The server will start on `http://localhost:3000`

## How to Use

### Web Interface (HTML)

1. **Enter Product Information:**
   - Navigate to `http://localhost:3000`
   - Fill in the name and price for each of the 5 products
   - Click "Calculate Total Price"

2. **View Results:**
   - After submission, you'll see the calculation results
   - The data is automatically saved to MongoDB
   - You'll receive a confirmation with the database record ID

3. **View All Calculations:**
   - Click "View All Calculations" in the navigation
   - See all previously saved calculations with timestamps

### REST API (JSON)

For backend integration, use the REST API endpoints:

**📋 See [API_DOCUMENTATION.md](API_DOCUMENTATION.md) for complete API documentation**

Quick Example:
```bash
# Get all products
curl http://localhost:3000/api/products

# Get totals (total products purchased and total price)
curl http://localhost:3000/api/products/totals
```

## Endpoints

### Web Routes (HTML)
| Method | Endpoint       | Description                      |
|--------|----------------|----------------------------------|
| GET    | /              | Display product input form       |
| POST   | /calculate     | Calculate total and save to DB   |
| GET    | /calculations  | View all saved calculations      |

### API REST Routes (JSON)
| Method | Endpoint                | Description                                    |
|--------|-------------------------|------------------------------------------------|
| GET    | /api/products           | Get all products (JSON)                        |
| GET    | /api/products/totals    | Get total products purchased & total price     |
| POST   | /api/products           | Create new product calculation (JSON)          |

## Technologies Used

- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - MongoDB ODM
- **EJS** - Template engine
- **Body-Parser** - Parse request bodies

## MVC Architecture Explanation

### Model (`models/Product.js`)
Defines the data structure and database schema for products. Handles data validation and database operations.

### View (`views/*.ejs`)
Presents data to users through HTML templates. Renders dynamic content based on controller data.

### Controller (`controllers/productController.js`)
Contains business logic. Processes user input, interacts with the model, and determines which view to render.

## MongoDB Configuration

**⚠️ IMPORTANT: Before running the application, you must add your MongoDB URI!**

Edit the file: `config/database.js`

Replace this line:
```javascript
const MONGODB_URI = 'mongodb://localhost:27017/productsDB';
```

With your MongoDB connection string (the user will provide this).

## Author

Universidad ESPE - Desarrollo Web Avanzado - Examen U3

## License

ISC
