# ERP Backend System Server Setup

This directory contains the fully configured Node.js API backend for the ERP system (Clients, Suppliers, Products, Transactions).

## 🗄️ 1. Database Setup
1. Open your MySQL client (e.g., phpMyAdmin, MySQL Workbench, XAMPP).
2. Import the `database.sql` file located in `backend/database.sql`. This will automatically:
   - Create the database `auto_mivec_erp`
   - Create all tables: `users`, `clients`, `suppliers`, `products`, `transactions`.
   - Insert a default admin account (**Email**: `admin@erp.com` / **Password**: `123456`).

## ⚙️ 2. Environment Variables (.env)
A `.env` file is already created in the `backend` folder with the following configuration:
```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=
DB_NAME=auto_mivec_erp
JWT_SECRET=super_secret_jwt_key_12345
PORT=5000
```
*(You can modify these values if your MySQL password or port is different).*

## 🚀 3. How to Run

1. Open your terminal and navigate to the `backend` folder:
   ```bash
   cd backend
   ```
2. Install the necessary dependencies (Express, MySQL2, bcrypt, JWT, CORS, dotenv):
   ```bash
   npm install
   ```
3. Start the server:
   ```bash
   npm start
   ```
You should see: `Server started on port 5000`

---

## 🔗 4. API Endpoints
- **Auth:** `POST /api/register`, `POST /api/login`
- **Clients:** `GET /api/clients`, `POST /api/clients`, `PUT /api/clients/:id`, `DELETE /api/clients/:id`
- **Suppliers:** `GET /api/suppliers`, `POST /api/suppliers`, `PUT /api/suppliers/:id`, `DELETE /api/suppliers/:id`
- **Products:** `GET /api/products`, `POST /api/products`, `PUT /api/products/:id`, `DELETE /api/products/:id`
- **Transactions:** `GET /api/transactions`, `POST /api/transactions`
