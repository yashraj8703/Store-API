# Store API

A RESTful backend API for an e-commerce store built with Node.js, Express, and MongoDB. This API provides endpoints to query and filter products with advanced features like numeric filtering, sorting, field selection, and pagination.

## 📋 Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Quick Start](#quick-start)
- [Installation](#installation)
- [Configuration](#configuration)
- [Running the Project](#running-the-project)
- [API Endpoints](#api-endpoints)
- [Query Parameters](#query-parameters)
- [Examples](#examples)
- [Error Handling](#error-handling)
- [Database Schema](#database-schema)
- [Troubleshooting](#troubleshooting)
- [Future Enhancements](#future-enhancements)

## ✨ Features

- **Advanced Product Filtering** - Filter by name, company, price, and featured status
- **Numeric Filtering** - Advanced operators for price and rating (>, >=, =, <, <=)
- **Flexible Sorting** - Sort by any field in ascending or descending order
- **Field Selection** - Request only specific fields in the response
- **Pagination** - Navigate through results with customizable page size
- **Data Validation** - Schema validation with Mongoose
- **Error Handling** - Comprehensive error handling with custom middleware
- **Async/Await** - Modern async patterns with proper error handling
- **Database Seeding** - Script to populate database with sample data

## 🛠 Tech Stack

| Component | Technology | Version |
|-----------|-----------|---------|
| **Runtime** | Node.js | v14+ |
| **Framework** | Express.js | 4.17 |
| **Database** | MongoDB | Latest |
| **ODM** | Mongoose | 9.2 |
| **Language** | JavaScript (ES6+) | - |
| **Development** | Nodemon | 2.0.7 |
| **Environment** | dotenv | 8.2.0 |

## 📁 Project Structure

```
04-store-api/starter/
│
├── controllers/
│   └── products.js              # Business logic for product operations
│
├── db/
│   └── connect.js               # MongoDB connection configuration
│
├── middleware/
│   ├── error-handler.js         # Global error handling middleware
│   └── not-found.js             # 404 Not Found middleware
│
├── models/
│   └── product.js               # Mongoose Product schema definition
│
├── routes/
│   └── products.js              # Product API routes
│
├── app.js                       # Main Express application setup
├── populate.js                  # Database seeding script
├── products.json                # Sample product data
├── package.json                 # Project dependencies and metadata
├── .env                         # Environment variables (not in repo)
├── .env.example                 # Environment template
├── .gitignore                   # Git ignore rules
└── README.md                    # This file
```

## 🚀 Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Create .env file and add MongoDB URI
# (See Configuration section)

# 3. Seed the database
node populate.js

# 4. Start the server
npm start

# 5. Test the API
curl http://localhost:3000/api/v1/products
```

## 📦 Installation

### Prerequisites

- **Node.js** v14 or higher - [Download](https://nodejs.org/)
- **npm** (comes with Node.js)
- **MongoDB Account** - [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) (free) or local MongoDB

### Step 1: Clone/Download Project

```bash
cd 04-store-api/starter
```

### Step 2: Install Dependencies

```bash
npm install
```

This will install:
- `express` - Web framework for building the API
- `mongoose` - MongoDB object modeling
- `dotenv` - Environment variable management
- `express-async-errors` - Automatic error handling for async functions
- `nodemon` - Development server with hot reload

## ⚙️ Configuration

### Step 1: Create `.env` File

Create a `.env` file in the project root directory:

```bash
touch .env
```

### Step 2: Add Configuration

Copy the template from `.env.example` or manually create your `.env`:

```env
# MongoDB Connection String
MONGO_URI=mongodb+srv://<username>:<password>@cluster.mongodb.net/store-api?retryWrites=true&w=majority

# Server Port
PORT=3000
```

### Step 3: Configure MongoDB

#### Option A: MongoDB Atlas (Cloud - Recommended)

1. Visit [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a free account and sign in
3. Create a new project
4. Create a cluster (M0 Free Tier)
5. In the cluster overview, click "Connect"
6. Select "Connect your application"
7. Copy the connection string
8. In your `.env` file, set:
   ```env
   MONGO_URI=mongodb+srv://yourUsername:yourPassword@cluster.mongodb.net/store-api?retryWrites=true&w=majority
   ```
9. Replace `yourUsername` and `yourPassword` with your database user credentials

#### Option B: Local MongoDB

1. Install [MongoDB Community Edition](https://docs.mongodb.com/manual/installation/)
2. Start MongoDB:
   ```bash
   # Windows
   mongod
   
   # macOS (with Homebrew)
   brew services start mongodb-community
   
   # Linux
   sudo systemctl start mongod
   ```
3. In your `.env` file, set:
   ```env
   MONGO_URI=mongodb://localhost:27017/store-api
   ```

## ▶️ Running the Project

### Development Mode (Recommended)

```bash
npm start
```

This starts the server with **Nodemon**, which automatically restarts when you make changes.

**Expected Output:**
```
✅ MongoDB Connected: cluster0.mongodb.net
🚀 Server running on port 3000
```

### Seed Database with Sample Data

Before querying products, populate the database:

```bash
node populate.js
```

**Expected Output:**
```
✅ MongoDB Connected: cluster0.mongodb.net
🗑️ Old products deleted
✅ Products inserted
```

This script:
1. Connects to MongoDB
2. Deletes all existing products
3. Inserts sample products from `products.json`
4. Exits automatically

### Test the Server

```bash
# Simple GET request
curl http://localhost:3000/api/v1/products

# With filtering
curl "http://localhost:3000/api/v1/products?featured=true&sort=-price"
```

## 🔌 API Endpoints

### Get All Products

```
GET /api/v1/products
```

Retrieves all products with optional filtering, sorting, and pagination.

**Response Format:**
```json
{
  "products": [
    {
      "_id": "507f1f77bcf86cd799439011",
      "name": "Product Name",
      "price": 99.99,
      "featured": true,
      "rating": 4.5,
      "company": "ikea",
      "createdAt": "2024-01-15T10:30:00.000Z"
    }
  ]
}
```

**Status Codes:**
- `200 OK` - Request successful
- `404 Not Found` - Route does not exist
- `500 Internal Server Error` - Server error

## 🔍 Query Parameters

All parameters are optional and can be combined.

### Filter Parameters

#### `featured` - Boolean

Filter products by featured status.

```
GET /api/v1/products?featured=true
GET /api/v1/products?featured=false
```

#### `name` - String

Filter by exact product name (case-sensitive).

```
GET /api/v1/products?name=Kallax%20Shelving%20Unit
```

#### `company` - String

Filter by manufacturer. Valid values: `ikea`, `liddy`, `caressa`, `marcos`

```
GET /api/v1/products?company=ikea
```

#### `price` - String (Numeric Filter)

Filter by exact price or use numeric operators.

```
GET /api/v1/products?price=89.99                  # Exact match
```

See `numericFilters` parameter below for advanced range queries.

#### `numericFilters` - String

Advanced numeric filtering using operators for `price` and `rating` fields.

**Supported Operators:**
- `>` - Greater than
- `>=` - Greater than or equal
- `=` - Equal to
- `<` - Less than
- `<=` - Less than or equal

**Format:** `field operator value` (comma-separated for multiple filters)

```
GET /api/v1/products?numericFilters=price>50              # Price greater than $50
GET /api/v1/products?numericFilters=price>=100            # Price $100 or more
GET /api/v1/products?numericFilters=price<200             # Price less than $200
GET /api/v1/products?numericFilters=rating>=4.5           # Rating 4.5 or higher
GET /api/v1/products?numericFilters=price>50,rating>=4    # Combine filters
```

**Valid Fields for Numeric Filtering:**
- `price` - Product price
- `rating` - Product rating

### Formatting Parameters

#### `sort` - String

Sort results by any field. Prefix with `-` for descending order.

```
GET /api/v1/products?sort=price           # Ascending by price
GET /api/v1/products?sort=-price          # Descending by price
GET /api/v1/products?sort=rating          # Ascending by rating
GET /api/v1/products?sort=-createdAt      # Newest first
```

#### `fields` - String

Select specific fields (comma-separated). Always includes `_id`.

```
GET /api/v1/products?fields=name,price,rating
GET /api/v1/products?fields=name,company
```

#### `numericFilters` - String

Advanced numeric filtering using operators for `price` and `rating` fields.

**Supported Operators:**
- `>` - Greater than
- `>=` - Greater than or equal
- `=` - Equal to
- `<` - Less than
- `<=` - Less than or equal

**Format:** `field operator value` (comma-separated for multiple filters)

```
GET /api/v1/products?numericFilters=price>50              # Price greater than $50
GET /api/v1/products?numericFilters=price>=100            # Price $100 or more
GET /api/v1/products?numericFilters=price<200             # Price less than $200
GET /api/v1/products?numericFilters=rating>=4.5           # Rating 4.5 or higher
GET /api/v1/products?numericFilters=price>50,rating>=4    # Combine filters
```

**Valid Fields for Numeric Filtering:**
- `price` - Product price
- `rating` - Product rating

### Pagination Parameters

#### `page` - Number

Page number for pagination (1-indexed).

```
GET /api/v1/products?page=1
GET /api/v1/products?page=2
```

Default: `1`

#### `limit` - Number

Number of items per page.

```
GET /api/v1/products?limit=5
GET /api/v1/products?limit=20
```

Default: `10`

## 📚 Examples

### Example 1: Get All Featured Products

```bash
curl "http://localhost:3000/api/v1/products?featured=true"
```

**Response:**
```json
{
  "products": [
    {
      "_id": "507f1f77bcf86cd799439011",
      "name": "Kallax Shelving Unit",
      "price": 89.99,
      "featured": true,
      "rating": 4.7,
      "company": "ikea",
      "createdAt": "2024-01-15T10:30:00.000Z"
    }
  ]
}
```

### Example 2: Get IKEA Products Sorted by Price (Cheapest First)

```bash
curl "http://localhost:3000/api/v1/products?company=ikea&sort=price"
```

### Example 3: Get Highest Rated Products with Limited Fields

```bash
curl "http://localhost:3000/api/v1/products?sort=-rating&fields=name,price,rating&limit=5"
```

### Example 4: Get Second Page of Results (5 Products Per Page)

```bash
curl "http://localhost:3000/api/v1/products?page=2&limit=5"
```

### Example 5: Complex Query - Featured IKEA Products Sorted by Rating

```bash
curl "http://localhost:3000/api/v1/products?featured=true&company=ikea&sort=-rating&fields=name,price,rating"
```

### Example 6: Get Products with Specific Price Point

```bash
curl "http://localhost:3000/api/v1/products?price=49.99"
```

### Example 7: Get Products in Price Range ($50-$200)

Use numeric filters to find products within a price range.

```bash
curl "http://localhost:3000/api/v1/products?numericFilters=price>=50,price<=200"
```

**More numeric filter examples:**
```bash
# Products cheaper than $100
curl "http://localhost:3000/api/v1/products?numericFilters=price<100"

# Products rated 4.5 or higher
curl "http://localhost:3000/api/v1/products?numericFilters=rating>=4.5"

# High-rated cheaper products
curl "http://localhost:3000/api/v1/products?numericFilters=price<150,rating>=4"
```

### Example 8: Combine Multiple Features - IKEA Products Under $100 Plus Sorting and Field Selection

```bash
curl "http://localhost:3000/api/v1/products?company=ikea&numericFilters=price<100&sort=-rating&fields=name,price,rating"
```

This query:
- Filters to IKEA products only
- Limits to products under $100
- Sorts by highest rating first
- Returns only name, price, and rating fields

## ❌ Error Handling

The API includes comprehensive error handling:

### 404 Not Found

Accessing an undefined route:

```bash
curl http://localhost:3000/invalid-route
```

**Response:**
```
404: Route does not exist
```

### 500 Internal Server Error

When a database or server error occurs:

```json
{
  "msg": "Something went wrong, please try again"
}
```

**Common Causes:**
- MongoDB connection failure
- Invalid database query
- Missing required fields in request

### Validation Errors

When creating/updating products (future feature), validation errors will be returned:

```json
{
  "msg": "product name must be provided"
}
```

## 💾 Database Schema

### Product Collection

All products in the database follow this schema:

| Field | Type | Required | Default | Description |
|-------|------|----------|---------|-------------|
| `_id` | ObjectId | Auto | - | Unique MongoDB identifier |
| `name` | String | ✅ Yes | - | Product name |
| `price` | Number | ✅ Yes | - | Price in dollars |
| `featured` | Boolean | ❌ No | `false` | Featured product flag |
| `rating` | Number | ❌ No | `4.5` | Customer rating (0-5) |
| `company` | String | ✅ Yes | - | Manufacturer enum (ikea, liddy, caressa, marcos) |
| `createdAt` | Date | Auto | Now | Timestamp of creation |

### Sample Product Document

```json
{
  "_id": "507f1f77bcf86cd799439011",
  "name": "BILLY Bookcase",
  "price": 49.99,
  "featured": true,
  "rating": 4.8,
  "company": "ikea",
  "createdAt": "2024-01-15T10:30:00.000Z"
}
```

## 🔧 Troubleshooting

### Issue: "Cannot find module 'express'"

**Solution:** Install dependencies

```bash
npm install
```

### Issue: "MongoDB connection failed"

**Causes & Solutions:**

1. **Invalid MONGO_URI in .env**
   - Check the connection string is correct
   - Verify username and password don't contain special characters (URL encode if needed)

2. **MongoDB not running**
   - If using local MongoDB: Start with `mongod`
   - If using Atlas: Ensure cluster is active and you're connecting from an allowed IP

3. **Network access denied**
   - In Atlas: Go to Security → Network Access → Add your IP address
   - Or allow access from anywhere: `0.0.0.0/0` (not recommended for production)

**Debug:**
```bash
# Test MongoDB connection
mongosh "mongodb+srv://username:password@cluster.mongodb.net/"
```

### Issue: "Port 3000 already in use"

**Solution 1:** Use a different port

```bash
PORT=3001 npm start
```

**Solution 2:** Kill the process using port 3000

```bash
# Windows
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# macOS/Linux
lsof -i :3000
kill -9 <PID>
```

### Issue: "No products in database"

**Solution:** Run the populate script

```bash
node populate.js
```

### Issue: "Products not updating after code changes"

**Solution:** Nodemon should auto-restart, but you can manually restart:

```bash
# Stop: Ctrl + C
# Start again:
npm start
```
## 📚 Additional Resources

- [Express.js Documentation](https://expressjs.com/)
- [Mongoose Documentation](https://mongoosejs.com/)
- [MongoDB Documentation](https://docs.mongodb.com/)
- [REST API Best Practices](https://restfulapi.net/)
- [Node.js Best Practices](https://github.com/goldbergyoni/nodebestpractices)

## 📝 License

ISC

## 👤 Author

Created as part of Node.js and Express practice course

---

**Last Updated:** February 2024

**Need Help?** Check the comments in the source code files for detailed explanations of how each component works.
