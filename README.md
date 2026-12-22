# Learning Management System (LMS)

A full-stack Learning Management System built using **Spring Boot, React, and MySQL**. The application allows users to browse courses, search and filter courses, view course details, enroll in courses, and manage their enrollments.

## Features

### Backend (Spring Boot)

- Create and browse courses.
- Retrieve course details by ID.
- Search courses by title.
- Filter courses based on maximum price.
- Pagination for course listings.
- Student enrollment in courses.
- View student enrollments.
- Unenroll students from courses.
- Prevent duplicate enrollments.
- Validate course input fields.
- Prevent negative course prices.
- Global exception handling.
- RESTful API development.
- API documentation using Swagger / OpenAPI.
- Database relationships using Spring Data JPA and Hibernate.

### Frontend (React)

- Browse all available courses.
- Search courses by title.
- Filter courses by maximum price.
- Navigate courses using pagination.
- View detailed course information.
- Enroll in courses.
- View My Enrollments using Student ID.
- Unenroll from enrolled courses.
- Confirmation before unenrolling.
- Automatically update enrollment lists after unenrolling.
- Display enrollment dates.
- Loading, error, and empty states.
- Responsive UI using Bootstrap.

## Technologies Used

### Backend
- Java 21
- Spring Boot
- Spring Data JPA
- Hibernate
- MySQL
- Maven
- REST APIs
- Springdoc OpenAPI / Swagger

### Frontend
- React
- JavaScript
- HTML5
- CSS3
- Bootstrap
- Axios
- Vite

### Development Tools
- Visual Studio Code
- MySQL Workbench
- Eclipses 
- Git
- GitHub

## Database Design

The application uses three main entities:

1. **Student** – Stores student information.
2. **Course** – Stores course information.
3. **Enrollment** – Maintains student-course enrollment records.

### Entity Relationship Diagram
STUDENT {
        BIGINT id PK
        VARCHAR name
        VARCHAR email
    }
    COURSE {
        BIGINT id PK
        VARCHAR title
        VARCHAR description
        VARCHAR instructor
        INT duration
        DECIMAL price
    }
    ENROLLMENT {
        BIGINT id PK
        BIGINT student_id FK
        BIGINT course_id FK
        TIMESTAMP enrolled_at
    }

    
**Relationships:**
- One student can enroll in multiple courses.
- One course can have multiple students.
- Enrollment acts as the junction entity between Student and Course.
- Duplicate enrollment of the same student in the same course is prevented.

## Project Structure

LMS/

│
├── lms/

│   ├── src/main/java/

│   │   └── com/lms/
│   │       ├── controller/
│   │       ├── service/
│   │       ├── repository/
│   │       ├── entity/
│   │       ├── dto/
│   │       └── exception/
│   │

│   ├── src/main/resources/
│   ├── application-example.properties
│   └── pom.xml
│

├── lms-frontend/

│   ├── src/

│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   └── assets/

│   ├── package.json
│   └── vite.config.js
│

└── README.md

## Setup Instructions

### Prerequisites

- Java 21 or later
- Node.js and npm
- MySQL
- Maven

### 1. Clone the Repository

git clone YOUR_GITHUB_REPOSITORY_URL
cd LMS

### 2. Backend Setup

1. Create a MySQL database named `lms_db`.
2. Copy `application-example.properties` to `application.properties`.
3. Update the MySQL username and password in `application.properties`.
4. Open a terminal inside the `lms` directory.
5. Run the application:

mvn spring-boot:run

Backend URL: http://localhost:8080

Swagger UI: http://localhost:8080/swagger-ui/index.html

### 3. Frontend Setup

Open a terminal inside the `lms-frontend` directory.

Install dependencies:

npm install

Start the development server:
npm run dev

Frontend URL: http://localhost:5173

## API Documentation

Swagger UI provides interactive documentation for exploring and testing the backend REST APIs.

The application provides APIs for:

- Course management
- Course searching and filtering
- Course pagination
- Student enrollment
- Viewing student enrollments
- Unenrolling students

## Author

**Prerana Dattatray Survase**
