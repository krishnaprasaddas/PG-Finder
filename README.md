# PG Finder Web Application

A full-stack PG Finder platform that allows users to search and book PG rooms, owners to manage PG listings and availability, and admins to monitor the system through a secure dashboard.

---

## Features
 User Panel
- Search PGs using multiple filters:
  - State, City, Area (Place)
  - Price range
  - Available rooms
  - Move-in date
- View PG details with price and availability
- Book a PG room in real time
- Automatic room availability update after booking

 Owner Panel
- Add PG listings
- Set price, total rooms, and available rooms
- Update availability dynamically

 Admin Panel
- Secure admin login
- View system statistics:
  - Total users
  - Total PGs
  - Total bookings
- View all PG listings
- View all bookings with user details

---

**Backend**
- Node.js
- Express.js
- MySQL

**Frontend**
- HTML
- CSS
- JavaScript (Fetch API)

---

## Database Design

- `users` → stores users, owners, and admin (role-based)
- `pg` → stores PG details and availability
- `bookings` → stores booking information
- Foreign key relationships ensure data integrity

---

---

## ⚙️ Environment Setup

Create a `.env` file in the root directory:

```env
DB_HOST=localhost
DB_USER=your_mysql_username
DB_PASSWORD=your_mysql_password
DB_NAME=pgfinder
JWT_SECRET=your_secret_key
