\# JobConnect – Full Stack Job Portal



JobConnect is a full-stack job portal application that connects job seekers with recruiters. Candidates can search and apply for jobs, recruiters can post and manage job openings, and administrators can manage users, jobs, and applications.



\## Features



\### Candidate

\- Register and log in securely

\- Search and browse available jobs

\- View job details and apply

\- Manage candidate profile

\- Upload and manage resumes

\- Track application status



\### Recruiter

\- Register and log in

\- Create and manage job postings

\- View candidate applications

\- Review applicants and update application status

\- Manage recruiter profile



\### Administrator

\- View dashboard statistics

\- Manage users

\- View and manage job postings

\- Monitor applications



\## Technologies Used



\*\*Frontend\*\*

\- React.js

\- JavaScript

\- HTML5

\- CSS3

\- Vite



\*\*Backend\*\*

\- Java

\- Spring Boot

\- Spring Data JPA

\- Spring Security

\- JWT Authentication

\- Maven



\*\*Database\*\*

\- MySQL



\*\*Development Tools\*\*

\- Eclipse IDE

\- Visual Studio Code

\- Git and GitHub



\## Project Structure



```text

JOBCONNECT/

├── backend/

│   └── jobconnect-backend/

│       └── jobconnect-backend/

├── database/

├── documentation/

├── frontend/

│   ├── public/

│   ├── src/

│   ├── package.json

│   └── vite.config.js

└── README.md

```



\## How to Run the Project



\### 1. Backend Setup

\- Open the backend project in Eclipse.

\- Configure your MySQL database connection and JWT secret in `application.properties`.

\- Make sure MySQL is running and the database is created.

\- Run `JobconnectBackendApplication.java` as a Spring Boot application.

\- Backend runs at `http://localhost:8080`.



\### 2. Frontend Setup

\- Open a terminal in the `frontend` directory.

\- Install dependencies:



```bash

npm install

```



\- Start the React development server:



```bash

npm run dev

```



\- Open the local URL shown in the terminal, usually `http://localhost:5173`.



\## Security

\- JWT-based authentication

\- Password encryption using BCrypt

\- Role-based access for Candidate, Recruiter, and Admin

\- Sensitive configuration and uploaded resume files are excluded from Git tracking



\## Future Enhancements

\- Email notifications

\- Advanced job recommendations

\- Online deployment

\- Additional reporting features



\## Author



Developed as a full-stack project to demonstrate frontend development, backend API development, database integration, and authentication.

