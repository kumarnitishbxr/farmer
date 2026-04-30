# Smart Agriculture Backend

Node.js + Express + MongoDB backend for the Smart Agriculture, FoodTech & Rural Innovation Platform.

## Folder Structure

```text
server
├── package.json
├── .env.example
├── README.md
└── src
    ├── app.js
    ├── server.js
    ├── config
    │   └── db.js
    ├── controllers
    │   ├── authController.js
    │   ├── cropController.js
    │   ├── equipmentController.js
    │   ├── mandiController.js
    │   ├── orderController.js
    │   ├── productController.js
    │   └── weatherController.js
    ├── middleware
    │   ├── authMiddleware.js
    │   ├── errorMiddleware.js
    │   ├── ownershipMiddleware.js
    │   └── validateMiddleware.js
    ├── models
    │   ├── Crop.js
    │   ├── Equipment.js
    │   ├── Order.js
    │   ├── Product.js
    │   └── User.js
    ├── routes
    │   ├── authRoutes.js
    │   ├── cropRoutes.js
    │   ├── equipmentRoutes.js
    │   ├── index.js
    │   ├── mandiRoutes.js
    │   ├── orderRoutes.js
    │   ├── productRoutes.js
    │   └── weatherRoutes.js
    ├── utils
    │   ├── ApiError.js
    │   ├── asyncHandler.js
    │   └── generateToken.js
    └── validators
        ├── authValidators.js
        ├── cropValidators.js
        ├── equipmentValidators.js
        ├── orderValidators.js
        ├── productValidators.js
        └── weatherValidators.js
```

## Setup

1. Copy `.env.example` to `.env`
2. Install dependencies:

```bash
cd server
npm install
```

3. Run the API:

```bash
npm run dev
```

## API Overview

- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/auth/me`
- `POST /api/crops/recommend`
- `GET /api/weather?city=Patna`
- `GET /api/mandi/prices`
- `POST /api/products`
- `GET /api/products`
- `GET /api/products/:id`
- `PUT /api/products/:id`
- `DELETE /api/products/:id`
- `POST /api/orders`
- `GET /api/orders/me`
- `POST /api/equipment`
- `GET /api/equipment`
- `PUT /api/equipment/:id`
- `DELETE /api/equipment/:id`
- `POST /api/equipment/:id/rent`

## Postman Examples

### 1. Register Farmer

`POST /api/auth/register`

```json
{
  "name": "Ravi Singh",
  "email": "ravi@example.com",
  "password": "secret123",
  "role": "farmer"
}
```

### 2. Register Buyer

`POST /api/auth/register`

```json
{
  "name": "Anita Verma",
  "email": "anita@example.com",
  "password": "secret123",
  "role": "buyer"
}
```

### 3. Login

`POST /api/auth/login`

```json
{
  "email": "ravi@example.com",
  "password": "secret123"
}
```

Use the returned JWT as:

`Authorization: Bearer <token>`

### 4. Crop Recommendation

`POST /api/crops/recommend`

```json
{
  "soilType": "loamy",
  "location": "Bihar",
  "season": "Kharif"
}
```

### 5. Weather

`GET /api/weather?city=Patna`

Headers:

`Authorization: Bearer <token>`

### 6. Add Product

`POST /api/products`

```json
{
  "name": "Fresh Tomatoes",
  "description": "Pesticide-safe farm tomatoes",
  "category": "Vegetables",
  "price": 28,
  "quantity": 120,
  "unit": "kg",
  "location": "Patna"
}
```

### 7. Place Product Order

`POST /api/orders`

```json
{
  "productId": "665f0f9a7fb5450012ab3456",
  "quantity": 10
}
```

### 8. Add Equipment

`POST /api/equipment`

```json
{
  "name": "Mahindra Tractor 575",
  "type": "Tractor",
  "description": "45 HP tractor in good condition",
  "rentalPricePerDay": 2200,
  "location": "Nalanda"
}
```

### 9. Rent Equipment

`POST /api/equipment/:id/rent`

```json
{
  "rentalDays": 3
}
```
