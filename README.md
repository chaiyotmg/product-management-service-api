# Product Management Service API

Node.js Express API for managing product categories and products

## Getting Started

### 1. Prerequisites

- Node.js (v22.17.0)
- MongoDB (Local or via Docker)

### 2. Setup Environment

Create a `.env` file in the root directory and configure your variables (this example is for local development and testing only):

```env
PORT=3000
MONGODB_URI=mongodb://admin:password@localhost:27017/product_db?authSource=admin
NODE_ENV=development
DB_MAX_POOL_SIZE=10
DB_SERVER_SELECTION_TIMEOUT=5000
DB_SOCKET_TIMEOUT=30000
```

### 3. Database (MongoDB)

#### Using Docker

Run MongoDB as a container:

```bash
docker-compose up -d
```

#### Without Docker

Ensure MongoDB service is running on your system. Update the `MONGODB_URI` in your `.env` file if necessary.

### 4. Installation

Install project dependencies:

```bash
npm install
```

### 5. Run Migrations (Seed Data)

Initialize the database with sample categories and products:

```bash
npm run seed
```

### 6. Development

Run the server in development mode with auto-reload:

```bash
npm run dev
```

### 7. Build and Production

Compile TypeScript to JavaScript:

```bash
npm run build
```

Run the production build:

```bash
npm start
```
