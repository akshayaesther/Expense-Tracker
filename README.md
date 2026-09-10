# Spendwise — Personal Expense Tracker

A full-stack expense tracking web application built with React, Node.js, and MongoDB — helping users log expenses, set monthly budgets, and visualize spending patterns with an interactive dashboard.

## 🌟 Overview

Spendwise is a deployed, production-ready personal finance tool where users can register, log expenses by category, set a monthly budget, and instantly see where their money is going through a circular budget ring and a category-wise breakdown chart — all wrapped in a clean, warm-toned UI.

**🔗 Live Demo:** https://expense-tracker-nine-lyart-95.vercel.app

> ⚠️ Note: The backend is hosted on Render's free tier, which sleeps after inactivity. The first request may take 30–50 seconds to respond while the server wakes up.

## ✨ Features

**🔐 Authentication**
- Secure signup and login with JWT
- Passwords hashed with bcrypt before storage
- Protected routes — only logged-in users can access their dashboard

**💸 Expense Management**
- Add, view, and delete expenses
- Tag each expense with a category (Food, Transport, Shopping, Bills, Entertainment, Health, Other)
- Add optional notes to any expense

**📊 Budget Tracking**
- Set and update a custom monthly budget
- Circular progress ring showing how much of the budget has been spent
- Remaining balance shown in real time, with a warning color when over budget

**🥧 Visual Analytics**
- Interactive pie chart breaking down spending by category
- Category-coded icons and colors throughout the app for quick recognition

**☁️ Fully Deployed**
- Not just local code — live and usable by anyone with the link

## 🛠️ Tech Stack

**Frontend**

```bash
| Technology | Purpose |

| React 18 | UI framework |
| Vite | Build tool and dev server |
| React Router v6 | Client-side routing |
| Axios | HTTP requests to backend API |
| Tailwind CSS | Styling |
| Recharts | Pie chart for category breakdown |
| Lucide React | Icon library |
```

**Backend**

```bash
| Technology | Purpose |

| Node.js | Runtime environment |
| Express.js | REST API framework |
| MongoDB Atlas | Cloud-hosted NoSQL database |
| Mongoose | MongoDB object modelling |
| JSON Web Token (JWT) | User authentication |
| bcrypt.js | Password hashing |
| dotenv | Environment variable management |
| cors | Cross-origin resource sharing |
```

**Deployment**

```bash
| Service | Used for |

| Vercel | Frontend hosting |
| Render | Backend hosting |
| MongoDB Atlas | Database hosting |
```

## 🏗️ Architecture

**How a request flows through the app** (example: adding an expense)

1. **React (ExpenseForm component)** — user fills in title, amount, category, date, clicks "Add Expense"
2. **Axios** — sends a `POST /api/expenses` request to the backend, with the JWT token attached in the header
3. **Express route (`routes/expenseRoutes.js`)** — receives the request and passes it through auth middleware first
4. **Auth middleware (`middleware/auth.js`)** — verifies the JWT token, extracts the user's ID, blocks the request if the token is invalid
5. **Controller (`controllers/expenseController.js`)** — validates the input and builds the expense object
6. **Mongoose model (`models/Expense.js`)** — defines the shape of the expense (title, amount, category, date, user reference) and saves it to MongoDB
7. **MongoDB Atlas** — the expense is persisted, linked to the user's account
8. **Response** — travels back to React, which refreshes the expense list, updates the budget ring, and updates the category chart

**What each part is responsible for**

| Layer | Responsibility |

| **Pages** (`pages/`) | Full views the user navigates between — Login, Register, Dashboard |
| **Components** (`components/`) | Reusable UI pieces — ExpenseForm, ExpenseList, ExpenseChart, BudgetRing |
| **Context** (`context/`) | Global state shared app-wide — AuthContext tracks the logged-in user and their token across the whole app |
| **Routes** (`routes/`) | Backend URL endpoints — `authRoutes.js` handles login/register/budget, `expenseRoutes.js` handles all expense operations |
| **Middleware** (`middleware/`) | Security checkpoint — verifies the JWT token before any protected route runs |
| **Controllers** (`controllers/`) | The actual business logic — decides what to validate, save, or fetch |
| **Models** (`models/`) | Define the structure of each database collection — User, Expense |

**Why it's structured this way**
- **Separation of routes, controllers, and models** — keeps URL definitions, business logic, and data structure in separate files, making the backend easier to navigate and extend
- **Middleware as a single security gate** — authentication logic lives in one file (`auth.js`) instead of being repeated inside every controller
- **Context for auth state** — the logged-in user's info and token are needed across many components (Navbar, Dashboard, API calls), so Context avoids passing this data through props manually

## 📁 Project Structure

```bash
expense-tracker/
│
├── backend/
│ ├── config/
│ │ └── db.js
│ ├── models/
│ │ ├── User.js
│ │ └── Expense.js
│ ├── middleware/
│ │ └── auth.js
│ ├── controllers/
│ │ ├── authController.js
│ │ └── expenseController.js
│ ├── routes/
│ │ ├── authRoutes.js
│ │ └── expenseRoutes.js
│ ├── .env
│ ├── .gitignore
│ ├── package.json
│ └── server.js
│
└── frontend/
├── src/
│ ├── api/
│ │ └── axios.js
│ ├── context/
│ │ └── AuthContext.jsx
│ ├── components/
│ │ ├── ExpenseForm.jsx
│ │ ├── ExpenseList.jsx
│ │ ├── ExpenseChart.jsx
│ │ └── BudgetRing.jsx
│ ├── pages/
│ │ ├── Login.jsx
│ │ ├── Register.jsx
│ │ └── Dashboard.jsx
│ ├── App.jsx
│ ├── index.css
│ └── main.jsx
├── .env
├── index.html
├── package.json
└── vite.config.js
```

## ⚙️ Getting Started

**Prerequisites**
- Node.js v18 or higher
- A free MongoDB Atlas account

**1. Setup Backend**

```bash
cd backend
npm install
```

Start the backend server:

```bash
npm run dev
```

**2. Setup Frontend**

```bash
cd frontend
npm install
```

Start the frontend:
```bash
npm run dev
```

## 🔑 API Endpoints
```bash
| Method | Endpoint | Description |

| POST | `/api/auth/register` | Register a new user |
| POST | `/api/auth/login` | Login and receive JWT |
| PUT | `/api/auth/budget` | Update monthly budget |
| GET | `/api/expenses` | Get all expenses (auth required) |
| POST | `/api/expenses` | Create a new expense |
| PUT | `/api/expenses/:id` | Update an expense |
| DELETE | `/api/expenses/:id` | Delete an expense |
| GET | `/api/expenses/summary` | Get spending summary by category |
```

## 🗺️ Roadmap / Planned Improvements

- [ ] Search and filter expenses by date range/category
- [ ] Pagination for large expense lists
- [ ] 6-month spending trend line chart
- [ ] Recurring expense support (subscriptions, rent)
- [ ] CSV export of expense history
- [ ] Forgot password / email reset flow
- [ ] Dark/light theme toggle
- [ ] Landing page before login/register

## 👩‍💻 Developer

**A. Akshaya Esther**
🎓 B.Tech Information Technology — Anna University (BIT Campus, Trichy) — 2026
