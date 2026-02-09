# API REST Documentation

Backend API endpoints for Product Price Calculator (JSON only, no frontend)

Base URL: `http://localhost:3000`

---

## 📋 Endpoints

### 1. Get All Products
**GET** `/api/products`

Returns all product calculations from the database.

**Response Example:**
```json
{
  "success": true,
  "count": 3,
  "data": [
    {
      "_id": "65f3a2b1c9d8e4f5a6b7c8d9",
      "products": [
        { "name": "Coke", "price": 0.9 },
        { "name": "Pepsi", "price": 0.8 },
        { "name": "Water", "price": 0.5 },
        { "name": "Juice", "price": 1.5 },
        { "name": "Tea", "price": 1.2 }
      ],
      "totalPrice": 4.9,
      "createdAt": "2026-02-09T15:30:00.000Z"
    }
  ]
}
```

---

### 2. Get Totals (Total Products & Total Price)
**GET** `/api/products/totals`

Returns the total number of products purchased and the total price of all purchases.

**Response Example:**
```json
{
  "success": true,
  "data": {
    "totalProductsPurchased": 15,
    "totalPrice": "14.70",
    "numberOfPurchases": 3,
    "averagePurchasePrice": "4.90"
  }
}
```

**Response Fields:**
- `totalProductsPurchased`: Total number of individual products (numberOfPurchases × 5)
- `totalPrice`: Sum of all purchase totals
- `numberOfPurchases`: Number of calculation entries in database
- `averagePurchasePrice`: Average price per purchase

---

### 3. Create Product Calculation
**POST** `/api/products`

Creates a new product calculation with 5 products.

**Request Headers:**
```
Content-Type: application/json
```

**Request Body:**
```json
{
  "products": [
    { "name": "Laptop", "price": 1200.50 },
    { "name": "Mouse", "price": 25.99 },
    { "name": "Keyboard", "price": 75.00 },
    { "name": "Monitor", "price": 350.00 },
    { "name": "Headphones", "price": 89.99 }
  ]
}
```

**Response Example:**
```json
{
  "success": true,
  "message": "Products saved successfully",
  "data": {
    "_id": "65f3a2b1c9d8e4f5a6b7c8d9",
    "products": [
      { "name": "Laptop", "price": 1200.50 },
      { "name": "Mouse", "price": 25.99 },
      { "name": "Keyboard", "price": 75.00 },
      { "name": "Monitor", "price": 350.00 },
      { "name": "Headphones", "price": 89.99 }
    ],
    "totalPrice": 1741.48,
    "createdAt": "2026-02-09T16:45:00.000Z"
  }
}
```

**Validation:**
- Must provide exactly 5 products
- Each product must have `name` and `price`
- Price must be a positive number

---

## 🧪 Testing with cURL

### Get all products:
```bash
curl http://localhost:3000/api/products
```

### Get totals:
```bash
curl http://localhost:3000/api/products/totals
```

### Create new product calculation:
```bash
curl -X POST http://localhost:3000/api/products \
  -H "Content-Type: application/json" \
  -d "{\"products\":[{\"name\":\"Coke\",\"price\":0.9},{\"name\":\"Pepsi\",\"price\":0.8},{\"name\":\"Water\",\"price\":0.5},{\"name\":\"Juice\",\"price\":1.5},{\"name\":\"Tea\",\"price\":1.2}]}"
```

---

## 🧪 Testing with Postman

### Get all products:
1. Method: **GET**
2. URL: `http://localhost:3000/api/products`
3. Click **Send**

### Get totals:
1. Method: **GET**
2. URL: `http://localhost:3000/api/products/totals`
3. Click **Send**

### Create new product:
1. Method: **POST**
2. URL: `http://localhost:3000/api/products`
3. Headers: `Content-Type: application/json`
4. Body (raw JSON):
```json
{
  "products": [
    { "name": "Product 1", "price": 10.50 },
    { "name": "Product 2", "price": 20.00 },
    { "name": "Product 3", "price": 15.75 },
    { "name": "Product 4", "price": 8.25 },
    { "name": "Product 5", "price": 12.00 }
  ]
}
```
5. Click **Send**

---

## ⚠️ Error Responses

### 400 Bad Request
```json
{
  "success": false,
  "error": "You must provide exactly 5 products"
}
```

### 500 Internal Server Error
```json
{
  "success": false,
  "error": "Error message details"
}
```

---

## 🚀 Running the Server

```bash
npm start
```

Server runs on: `http://localhost:3000`
