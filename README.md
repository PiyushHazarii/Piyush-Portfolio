# Piyush Hazari — Portfolio Website

A full-stack personal portfolio website for **Piyush Hazari** (Backend Engineer), built with **React 19**, **Vite 8**, **Three.js**, and **Spring Boot 3**. It combines an interactive 3D-enhanced frontend, persistent dark/light theming, responsive section navigation, and a validated contact pipeline.

---

## Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
  - [Prerequisites](#prerequisites)
  - [1. Clone the Repository](#1-clone-the-repository)
  - [2. Configure Frontend Environment](#2-configure-frontend-environment)
  - [3. Run the Backend](#3-run-the-backend)
  - [4. Run the Frontend](#4-run-the-frontend)
- [API Reference](#api-reference)
- [Available Scripts](#available-scripts)
- [Configuration & Deployment](#configuration--deployment)
- [License](#license)

---

## Features

- **Splash Screen & Client Routing**: Animated entry splash screen at `/` that transitions to the main portfolio at `/home`, with fallback routing handled by React Router.
- **Interactive 3D & Motion**: Custom Three.js 3D scene (`Scene3D`), 3D perspective tilt cards (`Tilt3D`), Framer Motion animations, and intersection-observer scroll reveals (`useScrollReveal`).
- **Adaptive Navigation**:
  - Top navigation bar with active section tracking, theme toggle, and downloadable résumé (`Piyush_Resume.pdf`).
  - Floating desktop side dock with scroll-progress indicator and hover-expandable section labels.
  - Responsive mobile drawer menu for smaller viewports and touch devices.
- **Persistent Dark / Light Theme**: Theme state stored in `localStorage` (`ph-theme`) and applied via `data-theme` and `color-scheme` on `<html>`.
- **Comprehensive Portfolio Sections**: `Hero`, `About`, `Skills`, `Experience`, `Projects`, `GitHubActivity`, `Education`, `Certificates`, `Contact`, and `Footer`.
- **Validated Contact Workflow**:
  - Frontend form validation with real-time terminal-style status logs and EmailJS delivery (`@emailjs/browser`).
  - Spring Boot REST API (`POST /api/contact`) with Jakarta Bean Validation, H2 in-memory database support, and optional SMTP mail configuration.

---

## Tech Stack

### Frontend
| Technology | Version | Purpose |
| --- | --- | --- |
| React | `19.2.4` | UI library |
| Vite | `8.0.0` | Build tool & dev server |
| Three.js | `0.187.0` | 3D background/scene rendering |
| Framer Motion | `12.36.0` | UI transitions and animations |
| React Router DOM | `7.13.1` | Client-side routing (`/` and `/home`) |
| `@emailjs/browser` | `4.4.1` | Client-side email delivery |
| `react-intersection-observer` | `10.0.3` | Viewport visibility detection |
| React Icons | `5.6.0` | Iconography |
| Axios | `1.13.6` | HTTP client |

### Backend
| Technology | Version | Purpose |
| --- | --- | --- |
| Java | `17` | Runtime & language level |
| Spring Boot | `3.2.0` | REST API framework |
| Spring Web | `3.2.0` | HTTP endpoints & JSON serialization |
| Spring Validation | `3.2.0` | Request payload validation (`jakarta.validation`) |
| Spring Data JPA & H2 | `3.2.0` | Persistence layer & in-memory database (`jdbc:h2:mem:portfolio`) |
| Spring Mail | `3.2.0` | Optional SMTP email integration |
| Maven | — | Dependency management & packaging |

---

## Project Structure

```text
Piyush-Portfolio/
├── frontend/
│   ├── public/
│   │   ├── certificates/          # Certificate assets
│   │   ├── Piyush_Resume.pdf      # Downloadable résumé
│   │   └── favicon.svg
│   ├── src/
│   │   ├── assets/                # Images and SVGs
│   │   ├── components/            # Section & UI components (Navbar, Hero, Scene3D, Tilt3D, Contact, etc.)
│   │   ├── hooks/
│   │   │   └── useScrollReveal.js # Scroll-reveal hook
│   │   ├── App.jsx                # Route definitions & section observer
│   │   ├── main.jsx               # Application entry point
│   │   ├── theme.js               # Dark/light theme hook & persistence
│   │   └── index.css              # Global design tokens & base styles
│   ├── .env.example               # EmailJS environment variable template
│   ├── package.json
│   └── vite.config.js             # Vite config & /api proxy to localhost:8090
└── backend/
    ├── src/main/java/com/portfolio/
    │   ├── PortfolioApplication.java
    │   ├── controller/
    │   │   └── ContactController.java
    │   ├── model/
    │   │   └── ContactRequest.java
    │   └── service/
    │       └── ContactService.java
    ├── src/main/resources/
    │   └── application.properties
    └── pom.xml
```

---

## Getting Started

### Prerequisites

- **Node.js** `v18+` and **npm**
- **Java** `17`
- **Maven** `3.8+`

### 1. Clone the Repository

```bash
git clone <repository-url>
cd Piyush-Portfolio
```

### 2. Configure Frontend Environment

Create `frontend/.env` based on `frontend/.env.example` and provide your EmailJS credentials:

```env
VITE_EMAILJS_SERVICE_ID=your_emailjs_service_id
VITE_EMAILJS_TEMPLATE_ID=your_emailjs_template_id
VITE_EMAILJS_PUBLIC_KEY=your_emailjs_public_key
```

### 3. Run the Backend

```bash
cd backend
mvn clean package
java -jar target/backend-0.0.1-SNAPSHOT.jar
```

Or run directly with Maven:

```bash
mvn spring-boot:run
```

The backend server starts on `http://localhost:8090`.

### 4. Run the Frontend

```bash
cd frontend
npm install
npm run dev
```

The Vite development server starts on `http://localhost:5173` and proxies `/api` requests to `http://localhost:8090`.

---

## API Reference

### `POST /api/contact`

Validates and processes a contact form submission.

**Request Body (`application/json`):**

```json
{
  "name": "Jane Doe",
  "email": "jane@example.com",
  "subject": "Backend Engineering Inquiry",
  "message": "Hello, I would like to discuss a backend engineering opportunity."
}
```

**Validation Rules (`ContactRequest`):**
- `name`: Required (`@NotBlank`)
- `email`: Required (`@NotBlank`), valid email format (`@Email`)
- `subject`: Required (`@NotBlank`)
- `message`: Required (`@NotBlank`), minimum 10 characters (`@Size(min = 10)`)

**Response (`200 OK`):**

```json
{
  "success": true,
  "message": "Message sent successfully",
  "submissionId": "SUB-1710000000000",
  "timestamp": "2026-12-07T13:45:00.000000"
}
```

---

## Available Scripts

### Frontend (`frontend/`)
- `npm run dev` — Start the Vite development server
- `npm run build` — Build production bundle into `frontend/dist/`
- `npm run preview` — Preview the production build locally
- `npm run lint` — Run ESLint across the frontend codebase

### Backend (`backend/`)
- `mvn clean compile` — Compile Java sources
- `mvn spring-boot:run` — Run the Spring Boot application
- `mvn clean package` — Build the executable JAR in `backend/target/`

---

## Configuration & Deployment

1. **Frontend Production Build**:
   ```bash
   cd frontend
   npm run build
   ```
   Deploy the generated `frontend/dist/` directory to your static hosting provider (e.g., Vercel, Netlify, Cloudflare Pages) and configure the `VITE_EMAILJS_*` environment variables in your host's dashboard.
2. **Backend Packaging**:
   Package the backend with `mvn clean package` and run `backend/target/backend-0.0.1-SNAPSHOT.jar`.
3. **CORS & SMTP Mail**:
   - Update allowed origins in `backend/src/main/resources/application.properties` (or `ContactController.java`) for your production domain.
   - Uncomment and configure the `spring.mail.*` properties in `backend/src/main/resources/application.properties` if you want Spring Boot to send emails via SMTP.
4. **H2 Console**:
   Enabled in development at `/h2-console` (`jdbc:h2:mem:portfolio`); disable `spring.h2.console.enabled` in production environments.

---

## License

This project is licensed under the MIT License.
