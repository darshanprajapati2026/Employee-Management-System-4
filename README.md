# Employee Management System

A full-stack web application for managing employee records through a secure admin interface. The application provides an admin dashboard and employee-management features, including creating, viewing, searching, updating, and deleting employee records.

<p align="center">
  <strong>Live Demo:</strong>
  <a href="https://frabjous-trifle-fb25fc.netlify.app/">Open Employee Management System</a>
</p>

## Project Overview

The Employee Management System is designed to simplify employee record management from a centralized dashboard. Administrators can sign in and manage employee information through an intuitive web interface.

## Features

- Admin login and authentication
- Protected admin dashboard
- Dashboard overview
- View and search employee records
- Add new employees
- Update employee details
- Delete employee records
- Admin profile management
- Logout functionality
- Frontend and backend deployed separately

## Screenshots

> Add your project screenshots to the `screenshots/` folder in this repository. Keep the filenames below or update the paths to match your actual image filenames.

### Admin Login
![Admin Login](screenshots/home-page.png)

### Admin Dashboard
![Admin Dashboard](screenshots/dashboard-page(a).png)

### Admin Dashboard
![Admin Dashboard](screenshots/dashboard-page(b).png)

### Employee List
![Employee List](screenshots/employee-list-page.png)

### Add / Edit Employee
![Add or Edit Employee](screenshots/add-employee-page.png)

### Admin Profile
![Admin Profile](screenshots/admin-profile-page.png)

## Technology Stack

**Frontend**
- React
- JavaScript
- HTML5
- CSS3
- Vite

**Backend**
- Node.js
- Express.js
- REST API

**Database**
- MongoDB
- Mongoose

**Deployment**
- Netlify – Frontend
- Render – Backend

## Live Deployment

| Component | URL |
|---|---|
| Live application | https://frabjous-trifle-fb25fc.netlify.app/ |
| Backend service | https://employee-management-api-wyzk.onrender.com |

> Note: The backend is hosted separately from the frontend. On free hosting plans, the backend service may take a short time to wake up after a period of inactivity.

## Run the Project Locally

### Prerequisites

Make sure you have installed:

- Node.js (LTS recommended)
- npm
- MongoDB database (local MongoDB or MongoDB Atlas)
- Git

### 1. Clone the repository

```bash
git clone https://github.com/darshanprajapati2026/Employee-Management-System-4.git
cd Employee-Management-System-4
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create the environment file expected by your backend configuration and add your MongoDB connection string and any required authentication secrets.

For example, if your server reads these variable names:

```env
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
PORT=5000
```

Use the exact variable names and file location referenced in your server code. Do not commit real passwords, database credentials, API keys, or secret values to GitHub.

### 4. Start the backend

Open a terminal and run:

```bash
npm run server
```

### 5. Start the frontend

Open another terminal in the project root and run:

```bash
npm run dev
```

Open the local URL shown by Vite in your browser (commonly `http://localhost:5173`).

## Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Starts the Vite development server |
| `npm run server` | Starts the backend using the project's server script |

## Repository Structure

```text
Employee-Management-System-4/
├── public/
├── src/
│   └── api.js
├── server/
│   └── server.js
├── package.json
├── README.md
└── screenshots/
    ├── login-page.png
    ├── admin-dashboard.png
    ├── employee-list.png
    ├── add-employee.png
    └── admin-profile.png
```

> This is a simplified overview. Your repository may contain additional folders and files.

## API Configuration

The frontend communicates with the backend through the API configuration in `src/api.js`. For local development, make sure the frontend API base URL points to your locally running backend. For deployment, configure it to use your deployed backend URL.

## Future Improvements

- Role-based access for different user types
- Employee attendance management
- Department and designation management
- Export employee records
- Improved dashboard analytics

## Author

**Darshan Prajapati**

Full-Stack Web Developer

- GitHub: [darshanprajapati2026](https://github.com/darshanprajapati2026)
- Portfolio / Website: [Krushil Web Services](https://krushilwebservices.in/)

---

If you find this project useful, feel free to explore the repository and share your feedback.
