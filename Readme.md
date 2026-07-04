# GitHub Profile Analyzer API

A RESTful backend API built with **Node.js**, **Express.js**, **Prisma ORM**, and **MySQL** that analyzes public GitHub profiles using the GitHub Public API, generates useful repository insights, and stores the analysis in a MySQL database.

---

## 🚀 Live Demo

**Live API**

https://github-profile-analyzer-2y3a.onrender.com

**Swagger Documentation**

https://github-profile-analyzer-2y3a.onrender.com/api-docs

**GitHub Repository**

https://github.com/paritoshXsingh/github-profile-analyzer

---

## ✨ Features

- Analyze any public GitHub profile using a username
- Fetch profile information from the GitHub Public API
- Fetch all public repositories of a user
- Generate repository insights
- Store analysis results in MySQL
- Update existing profiles using Prisma Upsert
- Retrieve all analyzed profiles
- Retrieve a single analyzed profile
- Delete analyzed profiles
- Centralized error handling
- Interactive Swagger API Documentation

---

## 📊 Repository Insights

The application calculates and stores the following insights:

- Total Public Repositories
- Followers Count
- Following Count
- Public Gists
- Total Stars Across All Repositories
- Total Forks Across All Repositories
- Most Starred Repository
- Most Used Programming Language

---

## 🛠 Tech Stack

- Node.js
- Express.js
- Prisma ORM
- MySQL
- Axios
- GitHub REST API
- Swagger (swagger-jsdoc & swagger-ui-express)
- Railway (MySQL Database)
- Render (Deployment)

---

## 📁 Project Structure

```
src/
│
├── config/
│   └── prisma.js
│
├── controllers/
│   └── github.controller.js
│
├── middleware/
│   └── error.middleware.js
│
├── routes/
│   └── github.routes.js
│
├── services/
│   ├── github.service.js
│   └── profile.service.js
│
├── utils/
│   ├── AppError.js
│   ├── asyncHandler.js
│   └── calculateInsights.js
│
├── swagger.js
├── app.js
└── server.js

prisma/
└── schema.prisma
```

---

## ⚙️ Installation

### Clone the repository

```bash
git clone https://github.com/paritoshXsingh/github-profile-analyzer.git

cd github-profile-analyzer
```

### Install dependencies

```bash
npm install
```

### Create a `.env` file

```env
PORT=5000

DATABASE_URL=your_mysql_connection_string
```

### Generate Prisma Client

```bash
npx prisma generate
```

### Push Database Schema

```bash
npx prisma db push
```

### Start Development Server

```bash
npm run dev
```

The application will run on:

```
http://localhost:5000
```

---

## 📡 API Endpoints

| Method | Endpoint | Description |
|---------|----------|-------------|
| GET | `/` | Health Check |
| POST | `/api/github/:username` | Analyze and Store GitHub Profile |
| GET | `/api/github` | Get All Analyzed Profiles |
| GET | `/api/github/:username` | Get Single Analyzed Profile |
| DELETE | `/api/github/:username` | Delete Stored Profile |
| GET | `/api-docs` | Swagger API Documentation |

---

## 🗄 Database

The application stores the following information:

- GitHub ID
- Username
- Name
- Bio
- Public Repository Count
- Followers
- Following
- Public Gists
- Total Stars
- Total Forks
- Most Starred Repository
- Most Used Language
- Profile URL
- Avatar URL
- GitHub Account Creation Date
- Analysis Timestamp

---

## 🏗 Architecture

```
Client
   │
   ▼
Express Routes
   │
   ▼
Controllers
   │
   ├──────────────┐
   ▼              ▼
GitHub Service  Profile Service
   │              │
   ▼              ▼
GitHub API     Prisma ORM
                  │
                  ▼
               MySQL
```

---

## ⚠️ Error Handling

The API includes centralized error handling for:

- GitHub user not found
- Database errors
- Invalid routes
- Internal server errors
- GitHub API failures

Example response:

```json
{
  "success": false,
  "message": "GitHub user not found"
}
```

---

## 📮 Postman Collection

The Postman Collection includes:

- Health Check
- Analyze GitHub Profile
- Get All Profiles
- Get Single Profile
- Delete Profile

Exported collection file:

```
GitHub-Profile-Analyzer.postman_collection.json
```

---

## 🔮 Future Improvements

- JWT Authentication
- Pagination
- GitHub Personal Access Token Support
- Redis Caching
- Docker Support
- Unit & Integration Testing
- CI/CD Pipeline
- GitHub Actions

---

## 👨‍💻 Author

**Paritosh Singh**

GitHub: https://github.com/paritoshXsingh

---

## 📄 License

This project was developed as part of a backend assignment and is intended for educational and demonstration purposes.