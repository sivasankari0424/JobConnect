# JobConnect – Job Portal Application

JobConnect is a full-stack job portal application developed to connect job seekers with recruiters. Candidates can search and apply for jobs, manage their profiles and resumes, and track their applications. Recruiters can post jobs and manage applicants, while administrators can manage users, jobs, and applications.

## Features

### Candidate
- Register and log in securely.
- Search and browse available jobs.
- View job details.
- Apply for jobs.
- Track application status.
- Manage candidate profile.
- Upload and manage resumes.

### Recruiter
- Log in securely.
- Manage recruiter and company profile.
- Post and manage job listings.
- View candidate applications.
- Review applicant details.
- Update application status.

### Admin
- View dashboard statistics.
- Manage registered users.
- View and manage job listings.
- View all applications.

## Technologies Used

### Frontend
- React.js
- Vite
- JavaScript
- HTML5
- CSS3

### Backend
- Java 21
- Spring Boot
- Spring Security
- Spring Data JPA
- REST APIs
- JWT Authentication
- BCrypt Password Encryption

### Database
- MySQL

### Development Tools
- Visual Studio Code
- Eclipse IDE
- MySQL
- Postman
- Git

## Project Structure

```text
JOBCONNECT/
│
├── backend/
│   └── jobconnect-backend/
│       └── jobconnect-backend/
│           └── src/
│               └── main/
│                   ├── java/
│                   └── resources/
│
├── frontend/
│   └── src/
│       ├── pages/
│       ├── App.jsx
│       ├── App.css
│       └── main.jsx
│
└── README.md
```

## Database

Database name: `jobconnect_db`

Main database tables:
- users
- candidate_profiles
- recruiter_profiles
- jobs
- applications
- resumes

## How to Run the Project

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### 2. Start the Backend

1. Open the backend project in Eclipse.
2. Configure your MySQL database connection.
3. Run `JobconnectBackendApplication.java`.

Backend URL:

```text
http://localhost:8080
```

### 3. Start the Frontend

Open a terminal inside the frontend folder.

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Frontend URL:

```text
http://localhost:5173
```

## Authentication and Security

- JWT-based authentication.
- Password encryption using BCrypt.
- Role-based access for Candidate, Recruiter, and Admin.
- Protected backend endpoints.

## Future Enhancements

- Email notifications for application updates.
- Advanced job filtering.
- Forgot password functionality.
- Cloud-based resume storage.
- Job recommendation system.

## Author

Developed as a Full Stack Java Development Project.

**Project Name:** JobConnect  
**Domain:** Full Stack Web Development  
**Frontend:** React.js  
**Backend:** Java Spring Boot  
**Database:** MySQL
