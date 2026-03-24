[🇧🇷 Leia em Português](README.pt-br.md)

# InternYo
A fullstack application for managing job applications. Built to centralize and organize the hiring process, allowing you to register, track, and update the status of each position in one place.

---

## Features
- User registration and authentication with JWT
- Create, edit, and delete job applications
- Status tracking per application (Interest, Pending, Hired, Rejected, Withdrawn)
- Detailed view of each position
- Responsive interface with confirmation modals

---

## Tech Stack

### Frontend
- React + TypeScript
- Axios for HTTP requests
- CSS for styling

### Backend
- Java
- Spring Boot
- Spring Security + JWT
- Spring Data JPA + Hibernate
- PostgreSQL
- Lombok for boilerplate reduction

---

## How to run

### Prerequisites
- Node.js
- Java 17+
- PostgreSQL

### Backend

1. Create a PostgreSQL database named `InternYo`
2. Set your credentials in `Backend/InternYo/src/main/resources/application.properties`:
```properties
spring.datasource.url=jdbc:postgresql://localhost:5432/InternYo
spring.datasource.username=your_username
spring.datasource.password=your_password
spring.jpa.hibernate.ddl-auto=update
```
3. Run the application:
```bash
cd Backend/InternYo
./mvnw spring-boot:run
```
The server runs at `http://localhost:8080`

### Frontend

```bash
cd Frontend
npm install
npm run dev
```

The application runs at `http://localhost:5173`

Available routes:
- `/auth/register` — sign up
- `/auth/login` — sign in
- `/home` — job applications
- `/dashboard` — dashboard

---

## Project structure

```
InternYo/
├── Backend/
│   └── InternYo/         # REST API built with Spring Boot
└── Frontend/             # Interface built with React + TypeScript
```

---

## Upcoming features
- Multiple themes 🎨
- Messaging with RabbitMQ 📨
- Statistics dashboard 📊
- Login/register styling
- More features coming soon! ✨
