# Portfolio Website

A modern, responsive portfolio website built with React and Spring Boot.

## Features

- **Frontend**: React 19 with Vite, featuring a terminal-inspired UI
- **Backend**: Spring Boot API for contact form submissions
- **Responsive Design**: Works on all devices
- **Animations**: Smooth transitions with Framer Motion
- **Contact Form**: Validated form with real-time feedback

## Tech Stack

### Frontend
- React 19.2.4
- Vite 8.0.0
- Axios 1.13.6
- Framer Motion 12.36.0
- React Icons 5.6.0

### Backend
- Spring Boot 3.2.0
- Java 17
- Maven
- H2 Database (for future use)

## Getting Started

### Prerequisites
- Node.js (v18+)
- Java 17
- Maven

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd portfolio
   ```

2. **Start the Backend**
   ```bash
   cd backend
   mvn clean package
   java -jar target/backend-0.0.1-SNAPSHOT.jar
   ```
   Backend runs on http://localhost:8090

3. **Start the Frontend**
   ```bash
   cd frontend
   npm install
   npm run dev
   ```
   Frontend runs on http://localhost:5174

## API Endpoints

### POST /api/contact
Submit a contact form message.

**Request Body:**
```json
{
  "name": "string",
  "email": "string",
  "subject": "string",
  "message": "string"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Message sent successfully",
  "submissionId": "SUB-...",
  "timestamp": "2026-03-15T..."
}
```

## Project Structure

```
portfolio/
├── frontend/          # React application
│   ├── src/
│   │   ├── components/  # Reusable components
│   │   ├── assets/      # Static assets
│   │   └── main.jsx     # App entry point
│   ├── package.json
│   └── vite.config.js
└── backend/           # Spring Boot application
    ├── src/main/java/com/portfolio/
    │   ├── controller/  # REST controllers
    │   ├── model/       # Data models
    │   ├── service/     # Business logic
    │   └── PortfolioApplication.java
    ├── src/main/resources/
    │   └── application.properties
    └── pom.xml
```

## Development

### Frontend Scripts
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build

### Backend Scripts
- `mvn clean compile` - Compile the project
- `mvn package` - Package the application
- `mvn spring-boot:run` - Run the application

## Deployment

1. Build the frontend:
   ```bash
   cd frontend
   npm run build
   ```

2. The `dist` folder contains the production build.

3. For backend, the JAR file is in `backend/target/`.

4. Update CORS origins in `ContactController.java` for production domain.

5. Configure email settings in `application.properties` for real email sending.

## Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

## License

This project is licensed under the MIT License.