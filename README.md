# Shoppyglobe API

E-commerce Backend API built with Node.js, Express, and MongoDB.

## Features

- **Product Management**: View all products, get single product details
- **Shopping Cart**: Add products, update quantities, remove items
- **User Authentication**: JWT-based authentication with registration and login
- **Protected Routes**: Cart routes are protected and require authentication

## Tech Stack

- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB with Mongoose
- **Authentication**: JWT (JSON Web Tokens)
- **Password Hashing**: bcryptjs

## Project Structure

```
shoppyglobe-api/
├── src/
│   ├── config/
│   │   └── db.js              # MongoDB connection
│   ├── middleware/
│   │   ├── auth.js            # JWT authentication middleware
│   │   └── errorHandler.js   # Error handling middleware
│   ├── models/
│   │   ├── Product.js         # Product model
│   │   ├── Cart.js            # Cart model
│   │   └── User.js            # User model
│   ├── routes/
│   │   ├── productRoutes.js  # Product API routes
│   │   ├── cartRoutes.js      # Cart API routes
│   │   └── authRoutes.js      # Auth API routes
│   ├── seed.js                # Seed data for products
│   └── server.js              # Main server file
├── .env                       # Environment variables
├── package.json               # Dependencies
└── README.md                  # Documentation
```

## API Endpoints

### Products (Public)
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/products` | Get all products |
| GET | `/api/products/:id` | Get single product |

### Authentication (Public)
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/register` | Register new user |
| POST | `/api/auth/login` | Login user |

### Cart (Protected - Requires JWT Token)
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/cart` | Get user's cart |
| POST | `/api/cart` | Add product to cart |
| PUT | `/api/cart/:id` | Update product quantity |
| DELETE | `/api/cart/:id` | Remove product from cart |
| DELETE | `/api/cart` | Clear entire cart |

## Installation & Setup

1. **Clone the repository**
   ```bash
   git clone https://github.com/harshvardhan0706/-Shoppyglobe-api.git
   cd shoppyglobe-api
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment variables**
   - Create a `.env` file in the root directory
   - Update MongoDB connection string as needed

4. **Start MongoDB**
   - Ensure MongoDB is running on your system
   - Or update the MONGODB_URI in .env to use MongoDB Atlas

5. **Seed the database (optional)**
   ```bash
   node src/seed.js
   ```

6. **Start the server**
   ```bash
   npm start
   ```

   The API will run on `http://localhost:5000`

## Testing with ThunderClient

### 1. Register a New User
- **Method**: POST
- **URL**: `http://localhost:5000/api/auth/register`
- **Body (JSON)**:
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}
```

### 2. Login User
- **Method**: POST
- **URL**: `http://localhost:5000/api/auth/login`
- **Body (JSON)**:
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```
- **Response**: You'll receive a JWT token

### 3. Get All Products
- **Method**: GET
- **URL**: `http://localhost:5000/api/products`

### 4. Get Single Product
- **Method**: GET
- **URL**: `http://localhost:5000/api/products/{product_id}`

### 5. Add to Cart (Protected)
- **Method**: POST
- **URL**: `http://localhost:5000/api/cart`
- **Headers**:
  - `Authorization`: `Bearer {your_jwt_token}`
- **Body (JSON)**:
```json
{
  "productId": "{product_id}",
  "quantity": 2
}
```

### 6. Update Cart Item (Protected)
- **Method**: PUT
- **URL**: `http://localhost:5000/api/cart/{cart_item_id}`
- **Headers**:
  - `Authorization`: `Bearer {your_jwt_token}`
- **Body (JSON)**:
```json
{
  "quantity": 3
}
```

### 7. Remove from Cart (Protected)
- **Method**: DELETE
- **URL**: `http://localhost:5000/api/cart/{cart_item_id}`
- **Headers**:
  - `Authorization`: `Bearer {your_jwt_token}`

## MongoDB Collections

### Products Collection
```javascript
{
  name: String,
  price: Number,
  description: String,
  stock: Number,
  category: String,
  image: String,
  createdAt: Date,
  updatedAt: Date
}
```

### Users Collection
```javascript
{
  name: String,
  email: String,
  password: String (hashed),
  role: String ('user' | 'admin'),
  createdAt: Date,
  updatedAt: Date
}
```

### Cart Collection
```javascript
{
  user: ObjectId (ref: User),
  items: [{
    product: ObjectId (ref: Product),
    quantity: Number,
    price: Number
  }],
  totalAmount: Number,
  createdAt: Date,
  updatedAt: Date
}
```

## Error Handling

All API responses follow a consistent format:
```json
{
  "success": true/false,
  "message": "Description",
  "data": {}
}
```

## Security Features

- Password hashing with bcryptjs
- JWT-based authentication
- Protected routes with token verification
- Input validation
- Error handling middleware

## License

ISC

## Author

Harsh Vardhan
