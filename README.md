
# Client Lead Management System (Mini CRM)

## Project Overview

The Client Lead Management System is a web-based CRM application developed to help businesses manage and organize their customer leads efficiently.

Users can add, view, edit, and delete lead information through a simple dashboard. The application uses MySQL to store lead information permanently.

## Features

- Add new customer leads.
- View all saved leads.
- Edit existing lead information.
- Delete unwanted leads.
- Store lead information in a MySQL database.
- Display lead status.

## Technologies Used

### Frontend
- HTML
- CSS
- JavaScript

### Backend
- Node.js
- Express.js

### Database
- MySQL

## Project Structure

```text
FUTURE_FS_02/
│
├── public/
│   ├── index.html
│   ├── css/
│   │   └── style.css
│   └── js/
│       └── app.js
│
├── server/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   └── leadsController.js
│   ├── routes/
│   │   └── leads.js
│   └── server.js
│
├── .env
├── .gitignore
├── package.json
└── README.md
```

## Database Setup

1. Open MySQL.
2. Create a database named `future_crm`.
3. Create a table named `leads`.

```sql
CREATE DATABASE future_crm;

USE future_crm;

CREATE TABLE leads (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(150) NOT NULL,
    phone VARCHAR(20) NOT NULL,
    status VARCHAR(50) DEFAULT 'New',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

## Installation

Install the required dependencies:

```bash
npm install express mysql2 dotenv cors
npm install --save-dev nodemon
```

## Environment Configuration

Create a `.env` file in the project root directory.

Add your MySQL configuration:

```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=future_crm
PORT=5000
```

Replace `your_mysql_password` with your own MySQL password.

## Running the Project

Start the backend server using:

```bash
node server/server.js
```

The backend server runs at:

http://localhost:5000

Open the frontend using VS Code Live Server.

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | /api/leads | View all leads |
| POST | /api/leads | Add a new lead |
| PUT | /api/leads/:id | Update a lead |
| DELETE | /api/leads/:id | Delete a lead |

## Project Objective

The main objective of this project is to develop a simple customer relationship management system that helps users manage customer information efficiently and understand the integration of frontend, backend, and database technologies.

## Author

Developed as part of the Future Interns Internship Program.

## Conclusion

The Client Lead Management System provides a simple and effective way to manage customer leads. It demonstrates the practical use of HTML, CSS, JavaScript, Node.js, Express.js, and MySQL in developing a full-stack web application.
