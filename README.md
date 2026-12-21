# SportSphere

A premium, India-focused multi-sport platform starter built with React, Tailwind CSS, Java 21, Spring Boot and MySQL.

## Included in this runnable MVP
- Premium responsive React storefront and sports discovery experience
- Dynamic sports catalogue and product marketplace
- Product search and sport filtering
- Cart stored in browser local storage
- User registration and login with BCrypt + JWT
- Spring Boot REST API, validation and JPA entities
- MySQL database with automatic starter data
- Docker Compose for MySQL
- CORS configuration and environment-based configuration

## Requirements
- Java 21+
- Maven 3.9+
- Node.js 20+
- MySQL 8+ (or Docker Desktop)

## Run with Docker MySQL
1. Start database:
   ```bash
   docker compose up -d
   ```
2. Start backend:
   ```bash
   cd backend
   ./mvnw spring-boot:run
   ```
   On Windows PowerShell:
   ```powershell
   .\\mvnw.cmd spring-boot:run
   ```
   If Maven wrapper is not present, run `mvn spring-boot:run`.
3. Start frontend in another terminal:
   ```bash
   cd frontend
   npm install
   npm run dev
   ```
4. Open http://localhost:5173

Backend: http://localhost:8080  
API base: http://localhost:8080/api/v1

## Configuration
Backend defaults are configured for the included Docker MySQL service. Override with:
- `DB_URL`
- `DB_USERNAME`
- `DB_PASSWORD`
- `JWT_SECRET`
- `JWT_EXPIRATION_MS`
- `APP_CORS_ORIGIN`

For production, set a long random JWT secret, use HTTPS, configure a managed database, add payment provider credentials, and disable development defaults.

## Demo data
The backend seeds sports and sample products on first startup. The product image URLs are remote Unsplash images.

## Main API endpoints
- `GET /api/v1/health`
- `GET /api/v1/sports`
- `GET /api/v1/sports/{slug}`
- `GET /api/v1/products`
- `GET /api/v1/products/{id}`
- `POST /api/v1/auth/register`
- `POST /api/v1/auth/login`
- `GET /api/v1/users/me` (Bearer token required)

Product filters:
`GET /api/v1/products?q=bat&sport=cricket&category=equipment`

## Project structure
- `frontend/` React + Vite + Tailwind
- `backend/` Spring Boot REST API
- `docker-compose.yml` MySQL

## Important scope note
This is a working MVP foundation, not a finished production marketplace. Orders, payment processing, vendor onboarding, tournament scoring, facility bookings, messaging and AI video analysis are intentionally left as next development modules. Never process real payments until provider webhooks, idempotency, refunds and reconciliation are implemented and tested.
