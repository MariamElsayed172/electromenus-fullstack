ElectroMenus - Full-Stack MERN Application

ElectroMenus is a modern, responsive, and fully localized food ordering platform built using the MERN stack (MongoDB, Express, React, Node.js) and styled with Tailwind CSS.

This project was designed with a scalable Model-View-Controller (MVC) architecture and features role-based access control (RBAC), secure JWT authentication, and dual-language support (English/Arabic).

Features

Secure Authentication: JWT-based login and registration with password hashing (bcrypt).

Role-Based Access Control (RBAC):

Admin: Access to the dashboard to manage products (CRUD) and update order statuses.

User: Ability to browse the menu, manage a shopping cart, place orders, and track order history securely.

Full Localization (i18n): Real-time switching between English (LTR) and Arabic (RTL) across the entire application.

Responsive UI: Mobile-first design utilizing Tailwind CSS and Lucide React icons.

RESTful API: Clean backend endpoints protected by custom middleware.

Tech Stack

Frontend:

React.js (bootstrapped with Vite)

Tailwind CSS (v3)

React Context API (Global State Management)

Backend:

Node.js & Express.js

MongoDB & Mongoose (ODM)

JSON Web Tokens (JWT) for secure routing

Installation & Setup

To run this project locally, you will need to have Node.js and a running instance of MongoDB installed on your machine.

1. Backend Setup

Open a terminal and navigate to the backend directory:

cd backend


Install the required dependencies:

npm install


Create a .env file in the root of the backend folder and add the following variables:

PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/electroeats
JWT_SECRET=your_super_secret_key_here


Start the backend server:

node server.js


(Note: The server will automatically seed the database with initial products and demo accounts on the first run).

2. Frontend Setup

Open a new terminal window and navigate to the frontend directory:

cd frontend


Install the required dependencies:

npm install


Start the Vite development server:

npm run dev


Open your browser and navigate to the URL provided in the terminal (usually http://localhost:5173).

Demo Accounts

The database is automatically seeded with two test accounts for easy review:

Admin Account:

Email: admin@electro.pi

Password: admin

User Account:

Email: user@electro.pi

Password: user

Architecture Overview

The backend follows a strict MVC (Model-View-Controller) pattern to ensure separation of concerns and maintainability:

models/: Mongoose schemas defining the database structure.

controllers/: Business logic for processing requests and interacting with the database.

routes/: API endpoint definitions mapping URLs to controllers.

middleware/: Custom request interceptors (e.g., verifying JWT tokens before accessing secure routes).

The frontend utilizes React Context to manage global state (Authentication, Cart, Translation Dictionary) to prevent prop-drilling and keep components clean.
