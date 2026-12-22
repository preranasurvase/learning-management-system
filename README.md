\# Learning Management System (LMS)



A full-stack Learning Management System built using Spring Boot and React.



\## Features



\### Backend

\- Create and browse courses

\- Search courses with pagination

\- View course details

\- Enroll students in courses

\- View student enrollments

\- Prevent duplicate enrollments

\- Input validation and global exception handling

\- REST APIs with Swagger documentation



\### Frontend

\- Browse and search courses

\- View course details

\- Enroll in courses

\- View My Enrollments

\- Responsive Bootstrap UI

\- Loading, error, and empty states



\## Technologies Used



\- Java 21

\- Spring Boot

\- Spring Data JPA

\- Hibernate

\- MySQL

\- React

\- JavaScript

\- Bootstrap

\- Axios

\- Maven



\## Project Structure



\- `lms/` – Spring Boot backend

\- `lms-frontend/` – React frontend



\## Setup Instructions



\### Backend



1\. Create a MySQL database named `lms\_db`.

2\. Copy `application-example.properties` to `application.properties`.

3\. Update the MySQL username and password.

4\. Run the Spring Boot application.



Backend URL: `http://localhost:8080`



Swagger UI: `http://localhost:8080/swagger-ui/index.html`



\### Frontend



Open a terminal inside `lms-frontend` and run:



```bash

npm install

npm run dev

Frontend URL: http://localhost:5173



Author
Prerana Dattatray Survase

