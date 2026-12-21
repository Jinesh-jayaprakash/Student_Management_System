# Student Management System

A full-stack web app to manage student records: view a dashboard with statistics, add, edit and delete and search and filter students. The frontend is built with React and Vite, the backend is with Node.js and Express.js, and the data is stored in MySQL (database).

Built by **Jinesh J S** as an assignment for the web development internship at RTH Infotech, Chennai.

## Tech stack

| Part | Technology |
|---|---|
| Frontend | React (Vite), Axios, plain CSS |
| Backend | Node.js, Express, mysql2, dotenv, cors |
| Database | MySQL 8 |

## Features

- Dashboard with statistics: total students, active and inactive counts, and students per department
- List of all students, newest first
- Add, edit and delete students (delete asks for confirmation)
- Search by name, with the matching letters highlighted
- Filter by department and by status, combined with the search
- Clicking a department bar or the Active / Inactive row in the dashboard applies that filter
- Form validation in the browser and again on the server
- REST API for all create, read, update and delete operations, connected to MySQL
- Clear error messages: invalid input, duplicate email, student not found, server or network failure
- Responsive layout for phone, tablet and desktop
- Reusable components, a separate API service file and a custom hook



## Setup

You need **Node.js 20.19 or newer** (check with `node -v`) and **MySQL 8**.


### 1. Database

Run `Database/schema.sql`. In MySQL Workbench: open the file with **File → Open SQL Script**, then click the lightning bolt. Or from a terminal:

```
mysql -u root -p < Database/schema.sql
```

If your MySQL does not run on the default port 3306, add `-P <port>`.

This creates the `student_db` database and the `students` table. To add sample students, run `Database/sample_data.sql` **once** (emails must be unique, so a second run shows a duplicate error).



### 2. Backend

```
cd Backend
npm install
```

Copy `.env.example` to `.env` (`copy .env.example .env` on Windows, `cp .env.example .env` on macOS or Linux), then open `.env` and enter your MySQL password and port.

```
npm run dev
```

The terminal should show `MySQL connected successfully` and `Server running on port 5000`. Check it at http://localhost:5000/api/health.

Use `npm start` instead of `npm run dev` to run without auto-restart.



### 3. Frontend

Open a second terminal.

```
cd Frontend
npm install
```

Copy `.env.example` to `.env`, then:

```
npm run dev
```

Open http://localhost:5173. Keep the backend running.



## Environment variables
**Backend** (`Backend/.env`)

| Variable | Example | Meaning |
|---|---|---|
| `PORT` | `5000` | Port of the API |
| `DB_HOST` | `localhost` | MySQL host |
| `DB_PORT` | `3306` | MySQL port. Use the port your MySQL runs on |
| `DB_USER` | `root` | MySQL user |
| `DB_PASSWORD` | `your_mysql_password` | MySQL password |
| `DB_NAME` | `student_db` | Database name |
| `CLIENT_URL` | `http://localhost:5173` | Frontend address allowed by CORS. No slash at the end |


**Frontend** (`Frontend/.env`)

| Variable | Example | Meaning |
|---|---|---|
| `VITE_API_URL` | `http://localhost:5000/api` | Base URL of the backend API |
Restart the server after changing a `.env` file.


## Database

Table `students`:

| Column | Type | Notes |
|---|---|---|
| `id` | INT, auto increment | Primary key |
| `name` | VARCHAR(100) | Required |
| `email` | VARCHAR(150) | Required, unique |
| `phone` | VARCHAR(15) | Optional |
| `department` | VARCHAR(50) | Required |
| `year_of_study` | TINYINT | Required, 1 to 4 |
| `status` | ENUM('Active', 'Inactive') | Default `Active` |
| `created_at` | TIMESTAMP | Set automatically |



## API reference

Base URL: `http://localhost:5000/api`

| Method | Endpoint | Description | Success |
|---|---|---|---|
| GET | `/health` | Check that the server is running | 200 |
| GET | `/students` | List students. Optional query: `search`, `department`, `status` | 200 |
| GET | `/students/stats` | Totals and students per department | 200 |
| GET | `/students/:id` | One student | 200 |
| POST | `/students` | Add a student | 201 |
| PUT | `/students/:id` | Update a student (send all fields) | 200 |
| DELETE | `/students/:id` | Delete a student | 200 |

Example: `GET /students?search=ar&department=CSE&status=Active`

Request body for `POST` and `PUT`:

```json
{
  "name": "Priya Sharma",
  "email": "priya@example.com",
  "phone": "9876501234",
  "department": "IT",
  "year_of_study": 2,
  "status": "Active"
}
```

Successful response (`POST`, status 201):

```json
{
  "success": true,
  "message": "Student added successfully",
  "data": {
    "id": 9,
    "name": "Priya Sharma",
    "email": "priya@example.com",
    "phone": "9876501234",
    "department": "IT",
    "year_of_study": 2,
    "status": "Active",
    "created_at": "2026-12-20T12:29:03.000Z"
  }
}
```

`GET /students/stats` response:

```json
{
  "success": true,
  "data": {
    "total": 8,
    "active": 6,
    "inactive": 2,
    "departments": [
      { "department": "CSE", "count": 3 },
      { "department": "IT", "count": 2 }
    ]
  }
}
```


### Error responses

Every error has `"success": false` and a `message`.

| Status | When | Example message |
|---|---|---|
| 400 | Invalid data | `Validation failed` (with an `errors` object, one message per field) |
| 400 | Invalid id or broken JSON | `Invalid student id`, `Invalid JSON in request body` |
| 404 | Student or route does not exist | `Student not found` |
| 409 | Email already used | `A student with this email already exists` |
| 500 | Unexpected server error | `Internal server error` |



Validation error example:

```json
{
  "success": false,
  "message": "Validation failed",
  "errors": {
    "email": "Enter a valid email address",
    "phone": "Phone must be exactly 10 digits"
  }
}
```


## Validation rules

The same rules run in the browser (`Frontend/src/utils/validation.js`) and on the server (`Backend/src/middleware/validateStudent.js`).

| Field | Rule |
|---|---|
| Name | Required. 2 to 100 letters; spaces, dots, hyphens and apostrophes allowed |
| Email | Required. Valid email format, up to 150 characters. Saved in lower case |
| Phone | Optional. Exactly 10 digits |
| Department | Required |
| Year of study | Required. 1, 2, 3 or 4 |
| Status | Active or Inactive |



## Troubleshooting

- **"Can't reach the server" in the app:** the backend is not running, or `CLIENT_URL` in `Backend/.env` does not exactly match the address of the frontend (`http://localhost:5173`).
- **`Database connection failed`:** check `DB_PASSWORD` and `DB_PORT` in `Backend/.env`, and that MySQL is running.
- **`EADDRINUSE` (port already in use):** an old server is still running. Find it with `netstat -ano | findstr :5000`, then stop it with `taskkill /PID <number> /F`.