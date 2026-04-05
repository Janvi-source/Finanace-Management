Finance Management Backend
1. Project Overview

This is a backend system for managing financial records, designed to support a dashboard where different users can view and manage transactions based on their roles.

Features included:

User registration, login, and role-based access control
CRUD operations for financial transactions
Dashboard APIs providing total income, expenses, net balance, category-wise totals, and recent transactions
Pagination for transaction listing
JWT-based authentication
Validation and proper error handling
2. Technologies Used
Node.js – JavaScript runtime for backend
Express.js – Web framework for API routing
MongoDB – Database to store users and transactions
Mongoose – MongoDB object modeling for Node.js
dotenv – Environment variable management
jsonwebtoken – Authentication with JWT tokens
bcryptjs – Password hashing

3. Folder Structure
finance-management/
│
├─ src/
│   ├─ controllers/        # Business logic for users and transactions
│   │   ├─ userController.js
│   │   └─ transactionController.js
│   │
│   ├─ middlewares/         # Authentication and authorization
│   │   └─ authMiddleware.js
│   │
│   ├─ models/             # MongoDB schemas
│   │   ├─ User.js
│   │   └─ Transaction.js
│   │
│   ├─ routes/             # API routes
│   │   ├─ userRoutes.js
│   │   └─ transactionRoutes.js
│   │
│   └─ app.js              # Main server file
│
├─ .env                    # Environment variables
├─ package.json
└─ README.md

4. Setup Instructions
Clone the repository
Install dependencies
npm install
Create a .env file with:
PORT=5000
JWT_SECRET=mysecretkey
MONGO_URI=mongodb://127.0.0.1:27017/Finance
Start the server
npm run dev

5. API Endpoints
User Authentication
| Method | Endpoint            | Access | Description             |
| ------ | ------------------- | ------ | ----------------------- |
| POST   | /api/users/register | Public | Register new user       |
| POST   | /api/users/login    | Public | Login and get JWT token |

| Method | Endpoint          | Access         | Description                      |
| ------ | ----------------- | -------------- | -------------------------------- |
| POST   | /api/transactions | Admin, Analyst | Create a new transaction         |
| GET    | /api/transactions | All roles      | Get transactions with pagination |

Pagination Query Parameters:

page → current page (default: 1)
limit → number of items per page (default: 10)

Dashboard Summary
| Method | Endpoint       | Access    | Description                                                                           |
| ------ | -------------- | --------- | ------------------------------------------------------------------------------------- |
| GET    | /api/dashboard | All roles | Returns total income, expenses, net balance, category totals, and recent transactions |

6. Role-Based Access Control
| Role    | Permissions                                                    |
| ------- | -------------------------------------------------------------- |
| Viewer  | Can view transactions and dashboard only                       |
| Analyst | Can view transactions, create transactions, and view dashboard |
| Admin   | Full access: manage users, transactions, and dashboard         |

7. Validation & Error Handling
Invalid or missing inputs return 400 Bad Request
Unauthorized access returns 401 Unauthorized
Forbidden actions (role restriction) return 403 Forbidden
Server errors return 500 Internal Server Error

8. Assumptions & Notes
The backend is not production-ready, but demonstrates core backend design principles.
Optional features like rate limiting, soft delete, or search are not implemented to avoid errors.
JWT tokens are used for authentication, and passwords are hashed for security.

9. How to Test
Register a new user using /api/users/register
Login with /api/users/login to get a JWT token
Include the token in requests:
Authorization: Bearer <your-token>
Use /api/transactions to create and view transactions
Use /api/dashboard to view summary data