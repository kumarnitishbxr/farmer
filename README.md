# Smart Agriculture, FoodTech & Rural Innovation Platform

Full-stack agriculture platform with a React frontend and a Node.js/Express backend for crop insights, weather intelligence, mandi prices, marketplace operations, and equipment rental.

## Tech Stack

### Frontend
- React
- Vite
- Tailwind CSS
- React Router
- Axios

### Backend
- Node.js
- Express.js
- MongoDB with Mongoose
- JWT Authentication

## Repository Structure

```text
Farmers
├── client
│   ├── src
│   ├── package.json
│   └── .env.example
├── server
│   ├── src
│   ├── package.json
│   ├── .env.example
│   └── README.md
└── .gitignore
```

## Features

- JWT-based authentication with `farmer` and `buyer` roles
- Crop recommendation API and connected frontend flows
- Weather integration through OpenWeather
- Sample mandi prices API
- Marketplace product listing and buying flows
- Equipment listing and rental flows
- Responsive dark-theme dashboard UI

## Local Setup

### 1. Clone and install

```bash
git clone <your-github-repo-url>
cd Farmers
cd client && npm install
cd ../server && npm install
```

### 2. Configure environment variables

Frontend:

```bash
cp client/.env.example client/.env
```

Backend:

```bash
cp server/.env.example server/.env
```

Update the backend `.env` with:
- `MONGO_URI`
- `JWT_SECRET`
- `OPENWEATHER_API_KEY`

If your backend runs on a custom port, update `client/.env`:

```env
VITE_API_URL=http://localhost:5001/api
```

### 3. Run the apps

Backend:

```bash
cd server
npm run dev
```

Frontend:

```bash
cd client
npm run dev
```

## Notes Before Pushing

- Do not commit `server/.env` or `client/.env`
- Do not commit `node_modules`, `dist`, or `.vite`
- If secrets were ever exposed locally, rotate them before publishing

## GitHub Push

```bash
git add .
git commit -m "Prepare Smart Agriculture platform for GitHub"
git branch -M main
git remote add origin <your-github-repo-url>
git push -u origin main
```
