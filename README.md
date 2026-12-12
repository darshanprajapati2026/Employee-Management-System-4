React + Vite

Employee Management System – Full-Stack Web Application

A full-stack Employee Management System developed using React.js, Node.js, Express.js and MongoDB.
This application helps administrators efficiently manage employee records through a secure and user-friendly dashboard.

🌐 Live Demo

Frontend:https://ems.krushilwebservices.in/

Backend API:** https://employee-management-system-4.onrender.com

🚀 Features

🔐 Admin Authentication
- Admin login and logout
- JWT-based authentication
- Protected dashboard routes
- Secure API access
- Admin profile management

👥 Employee Management
- Add new employees
- View employee records
- Update employee information
- Delete employee records
- Automatic employee ID generation

🔍 Employee List Management
- Search employees by name and email
- Filter employees by department
- Sort employee records
- Pagination
- Select records per page

 📊 Dashboard
- Employee statistics
- Department-wise employee distribution
- Interactive charts
- Automatic dashboard data updates

🔌 Backend REST API
- Employee CRUD APIs
- Admin authentication APIs
- MongoDB database integration
- JWT authorization middleware

 🛠️ Technologies Used
 Frontend
- React.js
- JavaScript (ES6+)
- HTML5
- CSS3
- React Router DOM
- Recharts
 Backend
- Node.js
- Express.js
- REST API
- JWT Authentication
- Mongoose
 Database
- MongoDB
- MongoDB Atlas
 Development Tools
- Visual Studio Code
- Postman
- Git
- GitHub
- Render
- Netlify

📂 Project Structure

```text
Employee-Management-System-4/
│
├── public/
│
├── src/
│   ├── components/
│   ├── pages/
│   │   ├── Login.jsx
│   │   ├── Dashboard.jsx
│   │   ├── EmployeeList.jsx
│   │   ├── AddEmployee.jsx
│   │   ├── EditEmployee.jsx
│   │   └── AdminProfile.jsx
│   │
│   ├── App.jsx
│   └── main.jsx
│
├── server/
│   ├── models/
│   ├── routes/
│   ├── middleware/
│   ├── server.js
│   └── .env
│
├── package.json
├── vite.config.js
└── README.md
```

 ⚙️ Installation & Setup
 1. Clone Repository

```bash
git clone https://github.com/darshanprajapati2026/Employee-Management-System-4.git
```
 2. Open Project Folder

```bash
cd Employee-Management-System-4
```
 3. Install Dependencies
```bash
npm install
```
 4. Configure Environment Variables
Create `server/.env` and configure:
```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```
Use your own secure credentials. Never upload `.env` files or passwords to GitHub.
 
 5. Run Backend
```bash
npm run server
```
 
 6. Run Frontend
Open another terminal:
```bash
npm run dev
```
 
 7. Open Application
```text
http://localhost:5173/
```
 
 🧪 API Testing
Backend APIs can be tested using Postman.
Main functionalities tested:
- Admin Login
- Dashboard Data
- Employee List
- Add Employee
- Update Employee
- Delete Employee
- Admin Profile
- Protected Routes
- Logout

👨‍💻 Developer

**Darshan Prajapati**
Junior Full-Stack Developer

- Portfolio: https://krushilwebservices.in
- GitHub: https://github.com/darshanprajapati2026
 📌 Project Purpose
Developed as a practical Full-Stack Development project to demonstrate frontend development, backend API integration, database management, authentication and employee record management.
